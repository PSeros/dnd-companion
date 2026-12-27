import { expect, type Locator, type Page, test } from '@playwright/test';
import { addFeat, addPreparedSpell, setEffects, setFirstClassLevel } from './database';
import { aUser, createHighElfWizard, registerViaPage, type TestUser } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function badges(page: Page): Locator {
  return card(page).getByRole('group', { name: 'Aktive Effekte' });
}

const BLESS = {
  id: 'segnen',
  name: 'Segnen',
  source: 'spell',
  changes: [
    { kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' },
    { kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 },
  ],
  duration: { kind: 'rounds', remaining: 8, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' },
  concentrationOf: 'elaria',
  casterName: 'Marik',
};

const POISONED = {
  id: 'gift',
  name: 'Vergiftet',
  source: 'condition',
  condition: 'poisoned',
  changes: [],
  duration: { kind: 'untilRemoved' },
};

const aToggle = (id: string) => ({
  id,
  name: `Schalter ${id}`,
  source: 'feature',
  changes: [],
  duration: { kind: 'untilRemoved' },
});

test.describe('Wirkungen auf der Karte', () => {
  let user: TestUser;

  test.beforeEach(async ({ page }, testInfo) => {
    user = aUser(testInfo, 'Tamsin');
    await registerViaPage(page, user);
    await createHighElfWizard(page, 'Elaria');
  });

  test('Given eine Wirkung auf dem Bogen, When das Zeichen geöffnet und beendet wird, Then sind Einzelheiten da und danach ist sie weg', async ({
    page,
  }) => {
    await setEffects(user, [BLESS]);
    await page.reload();
    const badge = badges(page).getByRole('button', { name: 'Segnen öffnen' });
    await expect(badge).toHaveCSS('cursor', 'pointer');
    await expect(card(page).getByText('durch Wirkung verändert')).toHaveCount(1);

    await badge.click();

    const details = page.getByRole('dialog');
    await expect(details.getByText('8 von 10 Rd.')).toBeVisible();
    await expect(details.getByText('von Marik · hält mit Konzentration')).toBeVisible();
    await expect(details.getByText('+1W4 auf Angriffswürfe')).toBeVisible();

    await details.getByRole('button', { name: 'Beenden' }).click();

    await expect(badge).toBeHidden();
    await expect(card(page).getByText('durch Wirkung verändert')).toHaveCount(0);
  });

  test('Given Segnen vorbereitet, When es im Dialog auf sich selbst gewirkt wird, Then trägt die Karte die Wirkung, bis die Konzentration endet', async ({
    page,
  }) => {
    await addPreparedSpell(user, { id: '2014:segnen', name: 'Segnen', level: 1, className: 'Magier' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const grade = page.getByRole('region', { name: '1. Grad' });
    const row = grade.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Segnen/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();

    const dialog = page.getByRole('dialog', { name: 'Segnen' });
    await expect(dialog.getByText('+1W4 auf Angriffswürfe, +1W4 auf Rettungswürfe')).toBeVisible();
    await expect(dialog.getByRole('button', { name: /Elaria/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.getByText('1 von 3')).toBeVisible();

    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    const badge = badges(page).getByRole('button', { name: 'Segnen öffnen' });
    await expect(badge).toBeVisible();
    await expect(grade.getByText('Plätze 1 / 2')).toBeVisible();

    await badge.click();
    await expect(page.getByRole('dialog').getByText('10 von 10 Rd.')).toBeVisible();
    await expect(page.getByRole('dialog').getByText('von Elaria · hält mit Konzentration')).toBeVisible();
    await page.keyboard.press('Escape');

    await card(page).getByRole('button', { name: 'Konzentration beenden' }).click();

    await expect(badge).toBeHidden();
  });

  test('Given Wunden heilen vorbereitet, When 3 eingetippt und auf sich selbst gewirkt wird, Then steigen die TP', async ({
    page,
  }) => {
    await addPreparedSpell(user, { id: '2014:wunden-heilen', name: 'Wunden heilen', level: 1, className: 'Magier' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    await card(page).getByLabel('Betrag').fill('5');
    await card(page).getByRole('button', { name: 'Schaden', exact: true }).click();
    const hitPoints = card(page).getByRole('progressbar', { name: 'Trefferpunkte' });
    await expect(hitPoints).toHaveAttribute('aria-valuenow', '2');
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Wunden heilen/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Wunden heilen' });
    await expect(dialog.getByRole('button', { name: 'Wirken' })).toBeDisabled();
    await expect(dialog.getByText(/^1W8( [+−] \d)?$/)).toBeVisible();
    await dialog.getByLabel('Betrag').fill('3');
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await expect(hitPoints).toHaveAttribute('aria-valuenow', '5');
  });

  test('Given Vertrauten finden vorbereitet, When die Eule gewählt wird, Then steht sie als Medaillon am Bild', async ({
    page,
  }) => {
    await addPreparedSpell(user, {
      id: '2014:vertrauten-finden',
      name: 'Vertrauten finden',
      level: 1,
      className: 'Magier',
    });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Vertrauten finden/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Vertrauten finden' });
    await expect(dialog.getByRole('button', { name: 'Wirken' })).toBeDisabled();
    await dialog.getByRole('button', { name: /^Eule/ }).click();
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await expect(card(page).getByRole('button', { name: 'Eule öffnen' })).toBeVisible();
  });

  test('Given Tiere beschwören auf Stufe 5, When Wölfe gewählt werden, Then kommen bis zu acht und stehen als Medaillons am Bild', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 5);
    await addPreparedSpell(user, {
      id: '2014:tiere-beschwoeren',
      name: 'Tiere beschwören',
      level: 3,
      className: 'Magier',
    });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Tiere beschwören/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Tiere beschwören' });
    await dialog.getByRole('searchbox', { name: 'Kreatur suchen' }).fill('Wolf');
    await dialog.getByRole('button', { name: /^Wolf/ }).click();
    await dialog.getByLabel('Anzahl (höchstens 8)').fill('8');
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await expect(card(page).getByRole('button', { name: '8 × Wolf öffnen' })).toBeVisible();
  });

  test('Given Schutz vor Energie auf Stufe 5, When Kälte gewählt und gewirkt wird, Then trägt die Karte die Resistenz gegen Kälte', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 5);
    await addPreparedSpell(user, {
      id: '2014:schutz-vor-energie',
      name: 'Schutz vor Energie',
      level: 3,
      className: 'Magier',
    });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Schutz vor Energie/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Schutz vor Energie' });
    await expect(dialog.getByRole('button', { name: 'Wirken' })).toBeDisabled();
    const cold = dialog.getByRole('group', { name: 'Wahl' }).getByRole('button', { name: 'Kälte' });
    await expect(cold).toHaveCSS('cursor', 'pointer');
    await cold.click();
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await badges(page).getByRole('button', { name: 'Schutz vor Energie (Kälte) öffnen' }).click();
    await expect(page.getByRole('dialog').getByText('Resistenz gegen Kälte')).toBeVisible();
  });

  test('Given Elaria ist vergiftet, When sie Schwache Genesung mit Vergiftet wirkt, Then ist der Zustand weg', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 3);
    await setEffects(user, [POISONED]);
    await addPreparedSpell(user, {
      id: '2014:schwache-genesung',
      name: 'Schwache Genesung',
      level: 2,
      className: 'Magier',
    });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const poisoned = badges(page).getByRole('button', { name: 'Vergiftet öffnen' });
    await expect(poisoned).toBeVisible();
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Schwache Genesung/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Schwache Genesung' });
    await expect(dialog.getByRole('button', { name: 'Wirken' })).toBeDisabled();
    await dialog.getByRole('group', { name: 'Endet' }).getByRole('button', { name: 'Vergiftet' }).click();
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await expect(poisoned).toBeHidden();
  });

  test('Given Falsches Leben mit 7 temporären TP, When Elaria 7 Schaden nimmt, Then endet das Zeichen mit den TP', async ({
    page,
  }) => {
    await addPreparedSpell(user, { id: '2014:falsches-leben', name: 'Falsches Leben', level: 1, className: 'Magier' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Falsches Leben/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Falsches Leben' });
    await expect(dialog.getByRole('button', { name: 'Wirken' })).toBeDisabled();
    await dialog.getByLabel('Temporäre TP').fill('7');
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    const badge = badges(page).getByRole('button', { name: 'Falsches Leben öffnen' });
    await badge.click();
    await expect(page.getByRole('dialog').getByText('solange temporäre TP da sind')).toBeVisible();
    await page.keyboard.press('Escape');

    await card(page).getByLabel('Betrag').fill('7');
    await card(page).getByRole('button', { name: 'Schaden', exact: true }).click();

    await expect(badge).toBeHidden();
  });

  test('Given Fliegen auf Stufe 5, When Elaria es auf sich wirkt, Then steht die Flugrate bei der Bewegung', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 5);
    await addPreparedSpell(user, { id: '2014:fliegen', name: 'Fliegen', level: 3, className: 'Magier' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Fliegen/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Fliegen' });
    await expect(dialog.getByText('Fliegen 18 m')).toBeVisible();
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await expect(card(page).getByRole('definition').filter({ hasText: 'Fliegen' })).toContainText('18 m');
  });

  test('Given ein Talent mit Schalter, Auslösen und Gewährtem, When es benutzt wird, Then wirken alle drei', async ({
    page,
  }) => {
    await addFeat(user, { id: '2014:probetalent', name: 'Probetalent' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=merkmale`);
    await card(page).getByLabel('Betrag').fill('5');
    await card(page).getByRole('button', { name: 'Schaden', exact: true }).click();
    const hitPoints = card(page).getByRole('progressbar', { name: 'Trefferpunkte' });
    await expect(hitPoints).toHaveAttribute('aria-valuenow', '2');
    await expect(page.getByText('Gewährt Übung: Rettungswürfe (Konstitution)')).toBeVisible();

    const toggle = page.getByRole('button', { name: 'Probetalent schalten' });
    await expect(toggle).toHaveCSS('cursor', 'pointer');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(badges(page).getByRole('button', { name: 'Probetalent öffnen' })).toBeVisible();

    await page.getByRole('button', { name: 'Auslösen' }).click();
    const trigger = page.getByRole('dialog', { name: 'Probetalent' });
    await expect(trigger.getByRole('button', { name: /Elaria/ })).toHaveAttribute('aria-pressed', 'true');
    await trigger.getByRole('button', { name: 'Auslösen' }).click();
    await expect(trigger).toBeHidden();
    await expect(card(page).getByText('+4', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Auslösen' })).toBeDisabled();

    await page.getByRole('button', { name: 'Wirken' }).click();
    const cast = page.getByRole('dialog', { name: 'Wunden heilen' });
    await cast.getByLabel('Betrag').fill('3');
    await cast.getByRole('button', { name: 'Wirken' }).click();
    await expect(cast).toBeHidden();
    await expect(hitPoints).toHaveAttribute('aria-valuenow', '5');
  });

  test('Given ein Zustand, When die Karte erscheint, Then steht er als Zeichen am Bild statt in der Textzeile', async ({
    page,
  }) => {
    await setEffects(user, [POISONED]);
    await page.reload();

    await expect(badges(page).getByRole('button', { name: 'Vergiftet öffnen' })).toBeVisible();
    await expect(card(page).getByText('Vergiftet', { exact: true })).toHaveCount(0);
  });

  test('Given eine Karte, When ein Zustand gesetzt und beendet wird, Then steht er am Bild und ist danach wieder wählbar', async ({
    page,
  }) => {
    const menu = card(page).getByRole('button', { name: 'Zustand', exact: true });
    await menu.click();
    await page.getByRole('menuitem', { name: 'Vergiftet' }).click();
    const badge = badges(page).getByRole('button', { name: 'Vergiftet öffnen' });
    await expect(badge).toBeVisible();
    await expect(page.getByText('Vergiftet', { exact: true })).toBeVisible();

    await badge.click();
    await page.getByRole('dialog').getByRole('button', { name: 'Beenden' }).click();

    await expect(badge).toHaveCount(0);
    await menu.click();
    await expect(page.getByRole('menuitem', { name: 'Vergiftet' })).toBeVisible();
  });

  test('Given eine Karte, When Erschöpfung per Kästchen gesetzt und eine Stufe zurückgenommen wird, Then bleibt die Stufe gespeichert', async ({
    page,
  }) => {
    const level = (value: number) => card(page).getByRole('group', { name: `Erschöpfung ${value}` });
    await card(page).getByRole('button', { name: 'Erschöpfung auf Stufe 2' }).click();
    await expect(level(2)).toHaveAttribute('aria-busy', 'false');
    await page.reload();
    await expect(level(2)).toBeVisible();

    await card(page).getByRole('button', { name: 'Erschöpfung auf Stufe 1' }).click();
    await expect(level(1)).toHaveAttribute('aria-busy', 'false');
    await page.reload();

    await expect(level(1)).toBeVisible();
  });

  test('Given eine Karte, When die Inspiration angekreuzt wird, Then bleibt sie gespeichert', async ({ page }) => {
    const inspiration = card(page).getByRole('switch', { name: 'Inspiration' });
    await inspiration.click();
    await expect(inspiration).toHaveAttribute('aria-busy', 'false');
    await page.reload();

    await expect(inspiration).toBeChecked();
  });

  test('Given sieben Wirkungen, When die Karte erscheint, Then stehen fünf am Bild und der Rest als Zahl', async ({
    page,
  }) => {
    await setEffects(user, ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map(aToggle));
    await page.reload();

    await expect(badges(page).getByRole('button')).toHaveCount(5);
    await expect(badges(page).getByRole('link', { name: '+2' })).toBeVisible();
  });
});
