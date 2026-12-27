import { type Browser, expect, type Locator, type Page, test, type TestInfo } from '@playwright/test';
import { setEffects } from './database';
import { aUser, createCampaign, createHighElfWizard, registerViaPage } from './support';

const LIVE = { timeout: 15_000 };

async function newPage(browser: Browser): Promise<Page> {
  return (await browser.newContext()).newPage();
}

/** Mira leitet, Lyra bringt ihre Elaria ein. */
async function aTable(browser: Browser, testInfo: TestInfo) {
  const gm = await newPage(browser);
  const lyra = await newPage(browser);
  await registerViaPage(gm, aUser(testInfo, 'Mira'));
  await createCampaign(gm, { name: 'Grabmal der Vernichtung', edition: '2014' });
  const campaignUrl = gm.url();
  const lyraUser = aUser(testInfo, 'Lyra');
  await registerViaPage(lyra, lyraUser);
  await createHighElfWizard(lyra, 'Elaria');
  const sheetUrl = lyra.url();
  await gm.goto(`${campaignUrl}/members`);
  await gm.getByRole('button', { name: 'Link erstellen' }).click();
  const invite = await gm.getByRole('textbox', { name: 'Einladungslink' }).first().inputValue();
  await lyra.goto(invite);
  await lyra.getByRole('button', { name: 'Beitreten' }).click();
  await expect(lyra.getByRole('link', { name: 'Helden' })).toBeVisible();
  await lyra.goto(`${sheetUrl}?reiter=profil`);
  await lyra.getByRole('button', { name: 'Einbringen' }).click();
  await expect(lyra.getByRole('link', { name: 'Grabmal der Vernichtung' }).first()).toBeVisible();
  return { gm, lyra, lyraUser, campaignUrl, sheetUrl };
}

async function newFight(gm: Page, campaignUrl: string, name: string): Promise<void> {
  await gm.goto(`${campaignUrl}/combat`);
  await gm.getByRole('textbox', { name: 'Name des Kampfes' }).fill(name);
  await gm.getByRole('button', { name: 'Neuer Kampf' }).click();
  await expect(gm.getByRole('textbox', { name: 'Name des Kampfes' })).toHaveValue(name);
}

/** Speichert den Kampf „Hinterhalt“: zwei Goblins mit Initiative 11 */
async function prepareGoblins(gm: Page, campaignUrl: string): Promise<void> {
  await newFight(gm, campaignUrl, 'Hinterhalt');
  await gm.getByRole('searchbox', { name: 'Bestiarium durchsuchen' }).fill('Goblin');
  await gm.getByRole('button', { name: 'Goblin hinzufügen', exact: true }).click();
  await gm.getByRole('button', { name: 'Noch einen Goblin' }).click();
  await expect(gm.getByLabel('Anzahl Goblin')).toHaveText('2');
  await gm.getByRole('textbox', { name: 'Initiative von Goblin' }).fill('11');
  await gm.getByRole('textbox', { name: 'Initiative von Goblin' }).press('Enter');
  await expect(gm.getByRole('textbox', { name: 'Initiative von Goblin' })).toHaveValue('11');
}

function bar(page: Page): Locator {
  return page.getByRole('region', { name: 'Kampf', exact: true });
}

/** Elaria würfelt eine 12 und hat +3 auf Initiative: Mit 15 beginnt sie vor den Goblins. */
async function startFight(gm: Page, lyra: Page, campaignUrl: string): Promise<void> {
  await prepareGoblins(gm, campaignUrl);
  await gm.getByRole('button', { name: 'Hinterhalt abrufen' }).click();
  await gm.getByRole('button', { name: 'Initiative abfragen' }).click();
  const prompt = bar(lyra).getByRole('form', { name: 'Initiative von Elaria' });
  await expect(prompt).toBeVisible(LIVE);
  await prompt.getByRole('textbox', { name: 'Wurf für die Initiative' }).fill('12');
  await expect(prompt.getByRole('status')).toHaveText('+3 = 15');
  await prompt.getByRole('button', { name: 'Eintragen' }).click();
  await expect(gm.getByRole('textbox', { name: 'Initiative von Elaria' })).toHaveValue('15', LIVE);
  await gm.getByRole('button', { name: 'Kampf starten' }).click();
  await expect(gm.getByRole('button', { name: 'Nächster Zug' })).toBeVisible();
}

test.describe('Kampf', () => {
  test('Given ein Mitspieler, When er das Abenteuer öffnet, Then führt „Charakter“ statt „Kampf“ zu seinem Bogen', async ({
    browser,
  }, testInfo) => {
    const { lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);

    await lyra.goto(campaignUrl);

    await expect(lyra.getByRole('link', { name: 'Kampf' })).toHaveCount(0);
    await lyra.getByRole('link', { name: 'Charakter', exact: true }).click();
    await expect(lyra).toHaveURL(sheetUrl);
  });

  test('Given ein Mitspieler, When er die Kampfseite direkt öffnet, Then landet er in der Übersicht', async ({
    browser,
  }, testInfo) => {
    const { lyra, campaignUrl } = await aTable(browser, testInfo);

    await lyra.goto(`${campaignUrl}/combat`);

    await expect(lyra).toHaveURL(campaignUrl);
  });

  test('Given zwei gespeicherte Kämpfe, When die SL einen abruft und beendet, Then bleibt er zum erneuten Abrufen', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await prepareGoblins(gm, campaignUrl);
    await newFight(gm, campaignUrl, 'Brücke');
    await gm.goto(`${campaignUrl}/combat`);
    const saved = gm.getByRole('list', { name: 'Gespeicherte Kämpfe' });
    await expect(saved.getByRole('listitem').filter({ hasText: 'Hinterhalt' })).toContainText('2× Goblin');
    await expect(saved.getByRole('listitem').filter({ hasText: 'Brücke' })).toContainText('Noch keine Gegner');

    await gm.getByRole('button', { name: 'Hinterhalt abrufen' }).click();
    await expect(gm.getByRole('heading', { name: 'Hinterhalt' })).toBeVisible();
    await gm.getByRole('button', { name: 'Initiative abfragen' }).click();
    await expect(bar(lyra).getByRole('form', { name: 'Initiative von Elaria' })).toBeVisible(LIVE);
    await gm.getByRole('button', { name: 'Kampf beenden' }).click();
    await gm.getByRole('button', { name: 'Wirklich beenden' }).click();

    await expect(gm.getByRole('button', { name: 'Hinterhalt abrufen' })).toBeVisible();
    await expect(bar(lyra)).toHaveCount(0, LIVE);
  });

  test('Given ein abgerufener Kampf, When die SL alles selbst einträgt und startet, Then wurde Lyra nie gefragt', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(sheetUrl);
    await prepareGoblins(gm, campaignUrl);

    await gm.getByRole('button', { name: 'Hinterhalt abrufen' }).click();
    await expect(gm.getByRole('button', { name: 'Initiative abfragen' })).toBeVisible();
    await lyra.reload();
    await expect(bar(lyra)).toHaveCount(0);
    await gm.getByRole('textbox', { name: 'Initiative von Elaria' }).fill('15');
    await gm.getByRole('textbox', { name: 'Initiative von Elaria' }).press('Enter');
    await expect(gm.getByRole('button', { name: 'Kampf starten' })).toBeEnabled();
    await gm.getByRole('button', { name: 'Kampf starten' }).click();

    await expect(bar(lyra).getByText('Du bist dran')).toBeVisible(LIVE);
    await expect(bar(lyra).getByRole('form')).toHaveCount(0);
  });

  test('Given ein Held kommt mitten im Kampf dazu, When die SL erst danach fragt, Then erscheint die Abfrage erst dann', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(sheetUrl);
    await prepareGoblins(gm, campaignUrl);
    await gm.getByRole('button', { name: 'Hinterhalt abrufen' }).click();
    await gm.getByRole('button', { name: 'Elaria entfernen' }).click();
    await gm.getByRole('button', { name: 'Kampf starten' }).click();
    await expect(gm.getByRole('button', { name: 'Nächster Zug' })).toBeVisible();
    await gm.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
    await gm.getByRole('dialog').getByRole('button', { name: 'Elaria' }).click();
    await gm.getByRole('dialog').getByRole('button', { name: 'Fertig' }).click();
    await expect(gm.getByRole('textbox', { name: 'Initiative von Elaria' })).toBeVisible();
    await expect(bar(lyra).getByRole('list', { name: 'Reihenfolge' })).toBeVisible(LIVE);
    await expect(bar(lyra).getByRole('list', { name: 'Reihenfolge' }).getByRole('img')).toHaveCount(3, LIVE);
    await expect(bar(lyra).getByRole('form')).toHaveCount(0);

    await gm.getByRole('button', { name: 'Initiative abfragen' }).click();

    await expect(bar(lyra).getByRole('form', { name: 'Initiative von Elaria' })).toBeVisible(LIVE);
    await expect(gm.getByRole('button', { name: 'Initiative abfragen' })).toHaveCount(0);
  });

  test('Given ein laufender Kampf, When die SL die gespeicherten Kämpfe öffnet, Then lässt sich kein zweiter abrufen', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);

    await gm.getByRole('link', { name: 'Gespeicherte Kämpfe' }).click();

    await expect(gm.getByRole('button', { name: 'Hinterhalt abrufen' })).toBeDisabled();
  });

  test('Given Goblins und ein Oger ohne Initiative, When die SL „Initiative würfeln“ klickt, Then hat jede Gruppe eine', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
    await createCampaign(page, { name: 'Grabmal der Vernichtung', edition: '2014' });
    await newFight(page, page.url(), 'Hinterhalt');
    const bestiary = page.getByRole('searchbox', { name: 'Bestiarium durchsuchen' });
    await bestiary.fill('Goblin');
    await page.getByRole('button', { name: 'Goblin hinzufügen', exact: true }).click();
    await page.getByRole('button', { name: 'Noch einen Goblin' }).click();
    await bestiary.fill('Oger');
    await page.getByRole('button', { name: 'Oger hinzufügen', exact: true }).click();
    await expect(page.getByRole('textbox', { name: 'Initiative von Oger' })).toHaveValue('');

    await page.getByRole('button', { name: 'Initiative würfeln' }).click();

    await expect(page.getByRole('textbox', { name: 'Initiative von Goblin' })).toHaveValue(/^\d+$/);
    await expect(page.getByRole('textbox', { name: 'Initiative von Oger' })).toHaveValue(/^-?\d+$/);
    await expect(page.getByRole('button', { name: 'Initiative würfeln' })).toHaveCount(0);
  });

  test('Given drei Wölfe, die einzeln würfeln, When die SL für Wolf 1 würfelt, Then ändert sich nur sein Wert', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
    await createCampaign(page, { name: 'Grabmal der Vernichtung', edition: '2014' });
    await newFight(page, page.url(), 'Rudel');
    await page.getByRole('searchbox', { name: 'Bestiarium durchsuchen' }).fill('Wolf');
    await page.getByRole('button', { name: 'Wolf hinzufügen', exact: true }).click();
    await page.getByRole('button', { name: 'Noch einen Wolf' }).click();
    await page.getByRole('button', { name: 'Noch einen Wolf' }).click();
    await expect(page.getByLabel('Anzahl Wolf')).toHaveText('3');
    await page.getByRole('button', { name: 'Wolf einzeln würfeln' }).click();
    await expect(page.getByRole('button', { name: 'Wolf einzeln würfeln' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('textbox', { name: 'Initiative von Wolf 2' }).fill('9');
    await page.getByRole('textbox', { name: 'Initiative von Wolf 2' }).press('Enter');
    await expect(page.getByRole('textbox', { name: 'Initiative von Wolf 2' })).toHaveValue('9');

    await page.getByRole('button', { name: 'Initiative für Wolf 1 würfeln' }).click();

    await expect(page.getByRole('textbox', { name: 'Initiative von Wolf 1' })).toHaveValue(/^\d+$/);
    await expect(page.getByRole('textbox', { name: 'Initiative von Wolf 2' })).toHaveValue('9');
    await expect(page.getByRole('textbox', { name: 'Initiative von Wolf 3' })).toHaveValue('');
  });

  test('Given kein Name, When die SL „Neuer Kampf“ klickt, Then öffnet sich der Kampf und lässt sich benennen', async ({
    browser,
  }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await gm.goto(`${campaignUrl}/combat`);

    await gm.getByRole('button', { name: 'Neuer Kampf' }).click();

    await expect(gm.getByRole('textbox', { name: 'Name des Kampfes' })).toHaveValue('Neuer Kampf');
  });

  test('Given ein gespeicherter Kampf, When die SL ihn löscht, Then verschwindet er', async ({ browser }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await newFight(gm, campaignUrl, 'Brücke');
    await gm.goto(`${campaignUrl}/combat`);

    await gm.getByRole('button', { name: 'Brücke löschen' }).click();
    await gm.getByRole('button', { name: 'Wirklich löschen' }).click();

    await expect(gm.getByRole('button', { name: 'Brücke abrufen' })).toHaveCount(0);
  });

  test('Given die SL bereitet vor, When Lyra ihren Bogen offen hat, Then sieht sie nichts davon', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(sheetUrl);

    await prepareGoblins(gm, campaignUrl);
    await lyra.reload();

    await expect(bar(lyra)).toHaveCount(0);
  });

  test('Given ein Kampf, When die SL ihn leitet, Then folgt Lyras Leiste ohne Neuladen, und Gegner bleiben anonym', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(sheetUrl);

    await startFight(gm, lyra, campaignUrl);

    await expect(bar(lyra).getByText('Du bist dran')).toBeVisible(LIVE);
    const tokens = bar(lyra).getByRole('list', { name: 'Reihenfolge' }).getByRole('img');
    await expect(tokens).toHaveCount(3);
    await expect(tokens.nth(1)).toHaveAccessibleName('Gegner');
    await expect(bar(lyra)).not.toContainText('Goblin');

    await gm.getByRole('button', { name: 'Nächster Zug' }).click();
    await expect(bar(lyra).getByText('Gegner ist dran')).toBeVisible(LIVE);
    await expect(tokens.last()).toHaveAccessibleName('Elaria');
  });

  test('Given Lyra liest im Kompendium, When die SL weiterschaltet, Then folgt die Leiste, ohne dass die Seite lädt', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(sheetUrl);
    await startFight(gm, lyra, campaignUrl);
    await lyra.goto('/compendium/conditions');
    await expect(bar(lyra).getByText('Du bist dran')).toBeVisible(LIVE);
    const pageLoads: string[] = [];
    lyra.on('request', (request) => {
      if (request.headers()['rsc'] !== undefined) {
        pageLoads.push(request.url());
      }
    });

    await gm.getByRole('button', { name: 'Nächster Zug' }).click();

    await expect(bar(lyra).getByText('Gegner ist dran')).toBeVisible(LIVE);
    expect(pageLoads).toEqual([]);
  });

  test('Given zwei Goblins, When die SL einzeln und gesammelt Schaden gibt, Then stimmen TP und Verlauf', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);

    await gm.getByLabel('Betrag für Goblin 1').fill('3');
    await gm.getByRole('button', { name: 'Schaden an Goblin 1' }).click();
    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Goblin 1' })).toHaveAttribute(
      'aria-valuenow',
      '4',
    );

    await gm.getByRole('checkbox', { name: 'Goblin 1 auswählen' }).check();
    await gm.getByRole('checkbox', { name: 'Goblin 2 auswählen' }).check();
    await gm.getByLabel('Betrag für alle Ausgewählten').fill('4');
    await gm.getByRole('button', { name: 'Schaden an alle Ausgewählten' }).click();
    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Goblin 1' })).toHaveAttribute(
      'aria-valuenow',
      '0',
    );
    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Goblin 2' })).toHaveAttribute(
      'aria-valuenow',
      '3',
    );

    await gm.getByLabel('Betrag für Goblin 2').fill('5');
    await gm.getByRole('button', { name: 'Temporäre TP für Goblin 2' }).click();
    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Goblin 2' })).toContainText('+5');

    await gm.getByRole('tab', { name: 'Verlauf' }).click();
    await expect(gm.getByRole('list', { name: 'Verlauf' })).toContainText('Goblin 1 besiegt');
  });

  test('Given Lyra trägt Schaden ein, When die SL den Kampf offen hat, Then sieht sie die TP ohne Neuladen', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(sheetUrl);
    await startFight(gm, lyra, campaignUrl);

    const card = lyra.getByRole('complementary', { name: 'Charakterkarte' });
    await card.getByLabel('Betrag').fill('5');
    await card.getByRole('button', { name: 'Schaden', exact: true }).click();

    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Elaria' })).toHaveAttribute(
      'aria-valuenow',
      '2',
      LIVE,
    );
  });

  test('Given ein laufender Kampf, When Lyra einen Wolf ruft, Then steht er ohne Neuladen in der Tabelle der SL', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await lyra.goto(`${sheetUrl}?reiter=gefaehrten`);
    await startFight(gm, lyra, campaignUrl);
    await lyra.getByRole('button', { name: 'Wesen hinzufügen' }).click();
    const dialog = lyra.getByRole('dialog', { name: 'Wesen wählen' });
    await dialog.getByLabel('Wesen suchen').fill('Wolf');
    const favorite = dialog.getByRole('button', { name: 'Wolf als Favorit', exact: true });
    await favorite.click();
    await expect(favorite).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: 'Fertig' }).click();

    await lyra.getByRole('button', { name: 'Rufen' }).click();

    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Wolf' })).toHaveAttribute(
      'aria-valuenow',
      '11',
      LIVE,
    );
  });

  test('Given ein angepasster Goblin, When die SL Werte und Merkmal ändert, Then zeigt der Wertekasten sie nur für ihn', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);

    await gm.getByRole('button', { name: 'Goblin 1', exact: true }).click();
    await gm.getByRole('button', { name: 'Werte von Goblin 1 anpassen' }).click();
    const dialog = gm.getByRole('dialog');
    await dialog.getByLabel('TP', { exact: true }).fill('20');
    await dialog.getByRole('button', { name: 'Hinzufügen' }).first().click();
    await dialog.getByRole('button', { name: 'Speichern' }).click();

    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Goblin 1' })).toHaveAttribute(
      'aria-valuemax',
      '20',
    );
    await expect(gm.getByRole('progressbar', { name: 'Trefferpunkte von Goblin 2' })).toHaveAttribute(
      'aria-valuemax',
      '7',
    );
    await expect(gm.getByRole('heading', { name: 'Neu' })).toBeVisible();
  });

  test('Given ein Goblin, When die SL einen Zustand setzt und wieder entfernt, Then steht er in Tabelle und Verlauf', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);

    await gm.getByRole('button', { name: 'Goblin 1', exact: true }).click();
    await gm.getByRole('button', { name: 'Zustand', exact: true }).click();
    await gm.getByRole('menuitem', { name: 'Liegend' }).click();
    await expect(gm.getByRole('list', { name: 'Reihenfolge' })).toContainText('Liegend');

    await gm.getByRole('button', { name: 'Liegend entfernen' }).click();
    await expect(gm.getByRole('list', { name: 'Reihenfolge' })).not.toContainText('Liegend');

    await gm.getByRole('tab', { name: 'Verlauf' }).click();
    await expect(gm.getByRole('list', { name: 'Verlauf' })).toContainText('Goblin 1: Liegend endet');
  });

  test('Given die Vorbereitung, When die SL die Initiative würfelt, Then steht das Ergebnis im Feld', async ({
    browser,
  }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await newFight(gm, campaignUrl, 'Brücke');
    await gm.getByRole('searchbox', { name: 'Bestiarium durchsuchen' }).fill('Oger');
    await gm.getByRole('button', { name: 'Oger hinzufügen', exact: true }).click();

    await gm.getByRole('button', { name: 'Initiative für Oger würfeln' }).click();

    await expect(gm.getByRole('textbox', { name: 'Initiative von Oger' })).toHaveValue(/^\d+$/);
  });

  test('Given ein verborgener Goblin, When die SL ihn aufdeckt, Then erscheint er erst dann in Lyras Leiste', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);
    const tokens = bar(lyra).getByRole('list', { name: 'Reihenfolge' }).getByRole('img');
    await expect(tokens).toHaveCount(3, LIVE);

    await gm.getByRole('button', { name: 'Goblin 1', exact: true }).click();
    await gm.getByRole('button', { name: 'Goblin 1 vor Mitspielern verbergen' }).click();
    await expect(tokens).toHaveCount(2, LIVE);

    await gm.getByRole('button', { name: 'Goblin 1 aufdecken' }).click();
    await expect(tokens).toHaveCount(3, LIVE);
  });

  test('Given Knöpfe im Kampf, When die Maus darüber fährt, Then zeigen Mauszeiger und Farbe, dass sie anklickbar sind', async ({
    browser,
    isMobile,
  }, testInfo) => {
    test.skip(isMobile, 'Hover gibt es nur mit Maus.');
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);
    const previous = gm.getByRole('button', { name: 'Vorheriger Zug' });
    const background = () => previous.evaluate((element) => getComputedStyle(element).backgroundColor);
    await gm.mouse.move(0, 0);
    await expect(previous).toHaveCSS('cursor', 'pointer');
    const idle = await background();

    await previous.hover();

    await expect.poll(background).not.toBe(idle);
  });

  test('Given ein laufender Kampf, When die SL eine andere Seite öffnet, Then schaltet sie über die Leiste weiter und beendet ihn', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);

    await gm.goto(`${campaignUrl}/spells`);
    await expect(bar(gm).getByText('Elaria ist dran')).toBeVisible();
    await bar(gm).getByRole('button', { name: 'Nächster Zug' }).click();
    await expect(bar(gm).getByText('Goblin 1 ist dran')).toBeVisible();

    await gm.goto(`${campaignUrl}/combat`);
    await gm.getByRole('button', { name: 'Kampf beenden' }).click();
    await gm.getByRole('button', { name: 'Wirklich beenden' }).click();

    await expect(bar(lyra)).toHaveCount(0, LIVE);
  });

  test('Given eine Wirkung auf Elaria, When die SL die Tabelle sieht, Then steht sie unter dem Namen und Einzelheiten im Detailbereich', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, lyraUser, campaignUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);
    const duration = { kind: 'rounds', remaining: 8, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' };
    await setEffects(lyraUser, [
      { id: 'segnen', name: 'Segnen', source: 'spell', changes: [], duration, casterName: 'Marik' },
    ]);

    await gm.reload();

    const order = gm.getByRole('list', { name: 'Reihenfolge' });
    await expect(order.getByText('Segnen · 8 Rd.')).toBeVisible();
    await order.getByRole('button', { name: /Elaria/ }).click();
    const details = gm.getByRole('list', { name: 'Aktive Effekte' });
    await expect(details.getByText('8 von 10 Rd.')).toBeVisible();
    await expect(details.getByText('von Marik')).toBeVisible();
  });

  test('Given Elaria im Kampf, When die SL ihr einen Zustand gibt und nimmt, Then folgen Tabelle, Bogen und Verlauf', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);
    await lyra.goto(sheetUrl);
    const order = gm.getByRole('list', { name: 'Reihenfolge' });
    const badge = lyra.getByRole('button', { name: 'Liegend öffnen' });

    await order.getByRole('button', { name: /Elaria/ }).click();
    await gm.getByRole('button', { name: 'Zustand', exact: true }).click();
    await gm.getByRole('menuitem', { name: 'Liegend' }).click();
    await expect(order).toContainText('Liegend');
    await expect(badge).toBeVisible(LIVE);

    await gm.getByRole('button', { name: 'Liegend entfernen' }).click();
    await expect(order).not.toContainText('Liegend');
    await expect(badge).toHaveCount(0, LIVE);

    await gm.getByRole('tab', { name: 'Verlauf' }).click();
    await expect(gm.getByRole('list', { name: 'Verlauf' })).toContainText('Elaria: Liegend endet');
  });

  test('Given Elaria im Kampf, When die SL sie erschöpft und eine Stufe nimmt, Then folgen Tabelle, Karte und Verlauf', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await startFight(gm, lyra, campaignUrl);
    await lyra.goto(sheetUrl);
    const order = gm.getByRole('list', { name: 'Reihenfolge' });
    const level = (value: number) => lyra.getByRole('group', { name: `Erschöpfung ${value}` });

    await order.getByRole('button', { name: /Elaria/ }).click();
    await gm.getByRole('button', { name: 'Zustand', exact: true }).click();
    await gm.getByRole('menuitem', { name: 'Erschöpfung', exact: true }).click();
    await expect(order).toContainText('Erschöpfung 1');
    await gm.getByRole('button', { name: 'Eine Erschöpfungsstufe mehr' }).click();
    await expect(order).toContainText('Erschöpfung 2');
    await expect(level(2)).toBeVisible(LIVE);

    await gm.getByRole('button', { name: 'Eine Erschöpfungsstufe weniger' }).click();
    await expect(order).toContainText('Erschöpfung 1');
    await expect(level(1)).toBeVisible(LIVE);

    await gm.getByRole('tab', { name: 'Verlauf' }).click();
    await expect(gm.getByRole('list', { name: 'Verlauf' })).toContainText('Elaria: Erschöpfung 2');
  });
});
