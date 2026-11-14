import { type Browser, expect, type Page, test, type TestInfo } from '@playwright/test';
import { aUser, buildSoulAmulet, createCampaign, createHighElfWizard, registerViaPage } from './support';

async function newPage(browser: Browser): Promise<Page> {
  return (await browser.newContext()).newPage();
}

function tileLink(page: Page, name: string) {
  return page.getByRole('link', { name: `${name}: Karte zeigen` });
}

/** Mira leitet „Der Schwarze Turm“; Lyra spielt dort Elaria mit 20 GM im Beutel, Morn spielt ohne Charakter mit. */
async function aTable(browser: Browser, testInfo: TestInfo) {
  const gm = await newPage(browser);
  const lyra = await newPage(browser);
  const morn = await newPage(browser);
  await registerViaPage(gm, aUser(testInfo, 'Mira'));
  await createCampaign(gm, { name: 'Der Schwarze Turm', edition: '2014' });
  const campaignUrl = gm.url();
  await registerViaPage(lyra, aUser(testInfo, 'Lyra'));
  await createHighElfWizard(lyra, 'Elaria');
  const sheetUrl = lyra.url();
  await join(lyra, await inviteLink(gm, campaignUrl));
  await lyra.goto(`${sheetUrl}?reiter=profil`);
  await lyra.getByRole('button', { name: 'Einbringen' }).click();
  await expect(lyra.getByRole('link', { name: 'Der Schwarze Turm' }).first()).toBeVisible();
  await lyra.goto(`${sheetUrl}?reiter=inventar`);
  const booking = lyra.getByLabel('Münzen buchen, etwa −12 GM oder 30 SM');
  await booking.fill('20 GM');
  await booking.press('Enter');
  await expect(lyra.getByRole('region', { name: 'Münzen' })).toContainText('20GM');
  await registerViaPage(morn, aUser(testInfo, 'Morn'));
  await join(morn, await inviteLink(gm, campaignUrl));
  return { gm, lyra, morn, campaignUrl, sheetUrl };
}

async function inviteLink(gm: Page, campaignUrl: string): Promise<string> {
  await gm.goto(`${campaignUrl}/members`);
  await gm.getByRole('button', { name: 'Link erstellen' }).click();
  const row = gm.getByTestId('invite-row').filter({ hasText: '0 von 1 genutzt' });
  await expect(row).toHaveCount(1);
  return row.getByRole('textbox', { name: 'Einladungslink' }).inputValue();
}

async function join(page: Page, inviteUrl: string): Promise<void> {
  await page.goto(inviteUrl);
  await page.getByRole('button', { name: 'Beitreten' }).click();
  await expect(page.getByRole('link', { name: 'Helden' })).toBeVisible();
}

/** Die SL legt im Abenteuer einen Gegenstand an und landet auf seiner Seite. */
async function createCampaignItem(
  gm: Page,
  campaignUrl: string,
  item: { readonly name: string; readonly price: string; readonly visibility: 'Öffentlich' | 'Geheim' },
): Promise<void> {
  await gm.goto(`${campaignUrl}/items/new`);
  await gm.getByRole('button', { name: 'Wundersamer Gegenstand' }).click();
  await gm.getByLabel('Name', { exact: true }).fill(item.name);
  await gm.getByLabel('Betrag').fill(item.price);
  await gm.getByRole('button', { name: item.visibility }).click();
  await gm.getByRole('button', { name: 'Anlegen' }).click();
  await expect(gm.getByRole('heading', { level: 2, name: item.name })).toBeVisible();
}

test.describe('Gegenstände anlegen', () => {
  test('Given ein Dolch als Vorlage, When Elaria einen Giftdolch mit Zusatzschaden anlegt, Then zeigt die Karte beide Schadensteile', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Lyra'));
    await createHighElfWizard(page, 'Elaria');
    await page.getByRole('link', { name: 'Inventar' }).click();
    await page.getByRole('link', { name: 'Neuer Gegenstand' }).click();
    await page.getByRole('button', { name: 'Waffe', exact: true }).click();
    await page.getByLabel('Vorlage').fill('Dolch');
    await page
      .getByRole('button', { name: /^Dolch/ })
      .first()
      .click();
    await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Dolch');
    await page.getByLabel('Name', { exact: true }).fill('Giftdolch');
    await page.getByRole('button', { name: 'Schaden hinzufügen' }).click();
    await page.getByLabel('Schadensart 2').selectOption({ label: 'Gift' });

    await page.getByRole('button', { name: 'Anlegen' }).click();

    const tile = page.getByRole('listitem').filter({ has: tileLink(page, 'Giftdolch') });
    await expect(tile.getByRole('img', { name: 'Eigener Gegenstand' })).toBeVisible();
    await tileLink(page, 'Giftdolch').click();
    const card = page.getByRole('article', { name: 'Giftdolch' });
    await expect(card).toContainText(/1W4(\+\d)? Stich \+ 1W4 Gift/);
    await expect(card.getByRole('img', { name: 'Eigener Gegenstand' })).toBeVisible();
  });

  test('Given ein Preis, When die SL ihn einträgt, Then sind Betrag und Münze breit genug zum Lesen', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
    await createCampaign(page, { name: 'Der Schwarze Turm', edition: '2014' });
    await page.goto(`${page.url()}/items/new`);

    await page.getByLabel('Betrag').fill('250');

    expect((await page.getByLabel('Betrag').boundingBox())?.width).toBeGreaterThan(80);
    expect((await page.getByLabel('Münze').boundingBox())?.width).toBeGreaterThan(60);
  });

  test('Given ein eigener Brief, When Elaria ihn umbenennt, Then heißt er im Inventar neu', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Lyra'));
    await createHighElfWizard(page, 'Elaria');
    await page.getByRole('link', { name: 'Inventar' }).click();
    await page.getByRole('link', { name: 'Neuer Gegenstand' }).click();
    await page.getByLabel('Name', { exact: true }).fill('Versiegelter Brief');
    await page.getByRole('button', { name: 'Anlegen' }).click();
    await tileLink(page, 'Versiegelter Brief').click();

    await page.getByRole('article', { name: 'Versiegelter Brief' }).getByRole('link', { name: 'Bearbeiten' }).click();
    await page.getByLabel('Name', { exact: true }).fill('Geöffneter Brief');
    await page.getByRole('button', { name: 'Speichern' }).click();

    await expect(page.getByRole('article', { name: 'Geöffneter Brief' })).toBeVisible();
  });
});

test.describe('Homebrew-Gegenstände', () => {
  test('Given eine Paktklinge mit Pakt der Klinge, When sie unter Homebrew angelegt ist, Then steht sie in der Schatzkammer', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Lyra'));
    await page.goto('/homebrew');
    await page.getByRole('link', { name: 'Neuer Gegenstand' }).click();
    await page.getByRole('button', { name: 'Waffe', exact: true }).click();
    await page.getByLabel('Name', { exact: true }).fill('Paktklinge');
    await page.getByLabel('Angriffsattribut').selectOption({ label: 'Automatisch' });
    await page.getByRole('button', { name: 'Pakt der Klinge' }).click();

    await page.getByRole('button', { name: 'Anlegen' }).click();
    await page.getByRole('link', { name: 'Im Kompendium ansehen' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Paktklinge' })).toBeVisible();
    await expect(page.getByRole('main')).toContainText('Pakt der Klinge');
  });
});

test.describe('Gegenstände des Abenteuers', () => {
  test('Given ein geheimer und ein öffentlicher Gegenstand, When ein Mitspieler die Gegenstände öffnet, Then sieht er nur den öffentlichen mit Preis', async ({
    browser,
  }, testInfo) => {
    const { gm, morn, campaignUrl } = await aTable(browser, testInfo);
    await createCampaignItem(gm, campaignUrl, { name: 'Schlüssel zum Turm', price: '250', visibility: 'Geheim' });
    await createCampaignItem(gm, campaignUrl, { name: 'Heiltrank der Abtei', price: '40', visibility: 'Öffentlich' });

    await morn.goto(`${campaignUrl}/items`);

    const list = morn.getByRole('list', { name: 'Gegenstände' });
    await expect(list).toContainText('Heiltrank der Abtei');
    await expect(list).toContainText('40 GM');
    await expect(list).not.toContainText('Schlüssel zum Turm');
    await expect(morn.getByRole('link', { name: 'Neuer Gegenstand' })).toHaveCount(0);
  });

  test('Given Elaria hat 20 GM, When die SL ihr den Schlüssel für 250 GM geben will, Then meldet der Dialog, dass die Münzen nicht reichen', async ({
    browser,
  }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await createCampaignItem(gm, campaignUrl, { name: 'Schlüssel zum Turm', price: '250', visibility: 'Geheim' });

    await gm.getByRole('button', { name: 'Schlüssel zum Turm geben' }).click();
    const dialog = gm.getByRole('dialog');
    await dialog.getByRole('radio', { name: /Elaria/ }).click();
    await dialog.getByLabel('Preis bezahlen lassen').check();
    await dialog.getByRole('button', { name: 'An Elaria geben' }).click();

    await expect(dialog.getByRole('alert')).toHaveText('Dafür reichen die Münzen nicht.');
    await expect(dialog.getByRole('status')).toHaveCount(0);
  });

  test('Given ein geheimer Schlüssel für 250 GM, When die SL ihn Elaria für 15 GM gibt, Then liegt er neu im Inventar und 5 GM bleiben', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await createCampaignItem(gm, campaignUrl, { name: 'Schlüssel zum Turm', price: '250', visibility: 'Geheim' });

    await gm.getByRole('button', { name: 'Schlüssel zum Turm geben' }).click();
    const dialog = gm.getByRole('dialog');
    await dialog.getByRole('radio', { name: /Elaria/ }).click();
    await dialog.getByLabel('Preis bezahlen lassen').check();
    await expect(dialog.getByLabel('Betrag')).toHaveValue('250');
    await dialog.getByLabel('Betrag').fill('15');
    await dialog.getByRole('button', { name: 'An Elaria geben' }).click();
    await expect(dialog.getByRole('status')).toHaveText('Schlüssel zum Turm an Elaria gegeben');

    await lyra.goto(`${sheetUrl}?reiter=inventar`);
    await expect(lyra.getByRole('region', { name: 'Münzen' })).toContainText('5GM');
    const tile = lyra.getByRole('listitem').filter({ has: tileLink(lyra, 'Schlüssel zum Turm') });
    await expect(tile).toContainText('Neu');
    await tileLink(lyra, 'Schlüssel zum Turm').click();
    await expect(
      lyra.getByRole('article', { name: 'Schlüssel zum Turm' }).getByRole('img', { name: 'Von der Spielleitung' }),
    ).toBeVisible();
    await expect(tile).not.toContainText('Neu');
    await lyra.reload();
    await expect(tile).not.toContainText('Neu');
  });

  test('Given die SL baut ein Seelenamulett im Editor, When sie es Elaria gibt, Then trägt Elaria es leer mit Freisetzen', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await gm.goto(`${campaignUrl}/items/new`);
    await buildSoulAmulet(gm);
    await gm.getByRole('button', { name: 'Anlegen' }).click();
    await expect(gm.getByRole('heading', { level: 2, name: 'Seelenamulett' })).toBeVisible();

    await gm.getByRole('button', { name: 'Seelenamulett geben' }).click();
    const dialog = gm.getByRole('dialog');
    await dialog.getByRole('radio', { name: /Elaria/ }).click();
    await dialog.getByRole('button', { name: 'An Elaria geben' }).click();
    await expect(dialog.getByRole('status')).toHaveText('Seelenamulett an Elaria gegeben');

    await lyra.goto(`${sheetUrl}?reiter=inventar`);
    await tileLink(lyra, 'Seelenamulett').click();
    const amulet = lyra.getByRole('article', { name: 'Seelenamulett' });
    await expect(amulet.getByText('0 / 20', { exact: true })).toBeVisible();
    await expect(amulet.getByText('Reaktion bei Schaden · Hälfte')).toBeVisible();
    await expect(amulet.getByRole('button', { name: 'Freisetzen' })).toBeVisible();
  });

  test('Given ein Trank des Widerstands aus der Schatzkammer, When die SL ihn Elaria als Sorte Kälte gibt, Then liegt der Kälte-Trank im Inventar', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTable(browser, testInfo);
    await gm.goto(`${campaignUrl}/items`);
    await gm.getByRole('button', { name: 'Ganze Schatzkammer' }).click();
    await gm.getByLabel('Gegenstände durchsuchen').fill('Trank des Widerstands');

    await gm.getByRole('button', { name: 'Trank des Widerstands geben' }).click();
    const dialog = gm.getByRole('dialog');
    await dialog.getByRole('radio', { name: /Elaria/ }).click();
    await dialog.getByLabel('Sorte').selectOption({ label: 'Kälte' });
    await dialog.getByRole('button', { name: 'An Elaria geben' }).click();
    await expect(dialog.getByRole('status')).toHaveText('Trank des Widerstands an Elaria gegeben');

    await lyra.goto(`${sheetUrl}?reiter=inventar`);
    await expect(tileLink(lyra, 'Trank des Widerstands (Kälte)')).toBeVisible();
  });
});
