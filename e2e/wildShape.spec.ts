import { expect, type Locator, type Page, test } from '@playwright/test';
import { setFirstClassLevel, setFirstClassSubclass } from './database';
import { aUser, createCampaign, registerViaPage, type TestUser } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function tabs(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Bereiche des Bogens' });
}

/** Baut über den Wizard eine Hochelf-Druidin nach 2014 und landet auf ihrem Bogen. */
async function createDruid(page: Page, name: string): Promise<void> {
  const next = (step: string) => page.getByRole('button', { name: `Weiter: ${step}` }).click();
  await page.goto('/characters/new');
  await next('Volk/Spezies');
  await page.getByRole('button', { name: /^Elf/ }).click();
  await page.getByRole('button', { name: /^Hochelf/ }).click();
  await next('Klasse');
  await page.getByRole('button', { name: /^Druide/ }).click();
  await next('Hintergrund');
  await page.getByRole('button', { name: /^Tempeldiener/ }).click();
  await next('Attribute');
  await page.getByRole('button', { name: 'Standardreihe' }).click();
  await next('Übungen');
  await page.getByRole('checkbox', { name: 'Naturkunde' }).click();
  await page.getByRole('checkbox', { name: 'Wahrnehmung' }).click();
  await next('Zauber');
  await page.getByRole('tab', { name: 'Zaubertricks' }).click();
  for (const cantrip of ['Druidenkunst', 'Flammen erzeugen']) {
    await page.getByRole('button', { name: `${cantrip} lernen`, exact: true }).click();
  }
  await next('Abschluss');
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Charakter anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}

/** Eine Druidin der Stufe 2 mit offenem Reiter Tiergestalt, auf Wunsch mit Zirkel */
async function aDruidOfLevel2(page: Page, user: TestUser, circle?: string): Promise<void> {
  await createDruid(page, 'Liora');
  await setFirstClassLevel(user, 2);
  if (circle !== undefined) {
    await setFirstClassSubclass(user, circle);
  }
  await page.reload();
  await tabs(page).getByRole('link', { name: 'Tiergestalt' }).click();
  await expect(page).toHaveURL(/reiter=tiergestalt/);
}

/** Merkt eine Gestalt über den Dialog als Favoriten. */
async function addFavorite(page: Page, name: string): Promise<void> {
  await page.getByRole('button', { name: 'Gestalt hinzufügen' }).click();
  const dialog = page.getByRole('dialog', { name: 'Gestalt wählen' });
  await dialog.getByLabel('Gestalt suchen').fill(name);
  const favorite = dialog.getByRole('button', { name: `${name} als Favorit`, exact: true });
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await dialog.getByRole('button', { name: 'Fertig' }).click();
  await expect(dialog).toBeHidden();
}

test.describe('Tiergestalt', () => {
  test('Given eine Druidin der Stufe 2, When sie einen Wolf als Favoriten merkt und sich verwandelt, Then zeigt die Karte den Wolf mit eigenen TP', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user);
    await addFavorite(page, 'Wolf');

    await page.getByRole('button', { name: 'Verwandeln' }).click();

    await expect(card(page).getByText('In Tiergestalt')).toBeVisible();
    await expect(card(page).getByRole('heading', { level: 1, name: 'Wolf' })).toBeVisible();
    await expect(card(page).getByRole('progressbar', { name: 'TP Wolf' })).toHaveAttribute('aria-valuenow', '11');
    await expect(page.getByRole('heading', { level: 3, name: /^Biss/ })).toBeVisible();
  });

  test('Given eine verwandelte Druidin, When sie den Zauber-Reiter öffnet und sich zurückverwandelt, Then war Zaubern gesperrt und sie ist wieder Liora', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user);
    await addFavorite(page, 'Wolf');
    await page.getByRole('button', { name: 'Verwandeln' }).click();
    await expect(card(page).getByText('In Tiergestalt')).toBeVisible();

    await tabs(page)
      .getByRole('link', { name: /Zauber/ })
      .click();
    await expect(page.getByText('In Tiergestalt kannst du nicht zaubern.')).toBeVisible();
    await card(page).getByRole('button', { name: 'Zurückverwandeln' }).click();

    await expect(card(page).getByRole('heading', { level: 1, name: 'Liora' })).toBeVisible();
    await expect(page.getByText('In Tiergestalt kannst du nicht zaubern.')).toBeHidden();
  });

  test('Given die SL erlaubt alle Kreaturen, When die Druidin im Abenteuer eine Gestalt sucht, Then steht auch ein Goblin zur Wahl', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await createCampaign(page, { name: 'Wilde Lande', edition: '2014' });
    await page.goto(`${page.url()}/rules`);
    await page.getByLabel(/Alle Kreaturen/).check();
    await page.getByRole('button', { name: 'Speichern' }).click();
    await expect(page.getByText('Gespeichert.')).toBeVisible();
    await aDruidOfLevel2(page, user);
    const sheetUrl = page.url();
    await page.goto(sheetUrl.replace('reiter=tiergestalt', 'reiter=profil'));
    await page.getByRole('button', { name: 'Einbringen' }).click();
    await expect(page.getByRole('link', { name: 'Wilde Lande' }).first()).toBeVisible();
    await page.goto(sheetUrl);

    await page.getByRole('button', { name: 'Gestalt hinzufügen' }).click();
    await page.getByRole('dialog', { name: 'Gestalt wählen' }).getByLabel('Gestalt suchen').fill('Goblin');

    await expect(page.getByRole('dialog').getByText('Goblin', { exact: true })).toBeVisible();
  });

  test('Given ein Zirkel mit Zirkelgestalten aus einem Paket, When die Druidin der Stufe 2 Gestalten sucht, Then darf sie bis HG 1 und wählt einen Braunbären', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user, 'Zirkel der Probe');

    await addFavorite(page, 'Braunbär');

    await expect(page.getByText('HG ≤ 1', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: /Braunbär/ })).toBeVisible();
  });

  test('Given ein Wolf als Favorit, When er gewählt ist, Then steht seine Aktion „Biss“ als ganzes Feld rechts', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user);

    await addFavorite(page, 'Wolf');

    await expect(page.getByRole('heading', { level: 3, name: /^Biss/ })).toBeVisible();
    await expect(page.getByText(/Nahkampfwaffenangriff/)).toBeVisible();
  });

  test('Given ein Merkmal mit Tierbund, When ein Wolf als Tiergefährte gerufen wird, Then steigt seine RK um den Übungsbonus', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user, 'Zirkel der Probe');
    await tabs(page).getByRole('link', { name: 'Gefährten' }).click();
    await page.getByRole('button', { name: 'Wesen hinzufügen' }).click();
    const dialog = page.getByRole('dialog', { name: 'Wesen wählen' });
    await dialog.getByLabel('Wesen suchen').fill('Wolf');
    const favorite = dialog.getByRole('button', { name: 'Wolf als Favorit', exact: true });
    await favorite.click();
    await expect(favorite).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: 'Fertig' }).click();

    await page.getByLabel('Als Tiergefährte').check();
    await page.getByRole('button', { name: 'Rufen' }).click();

    await expect(page.getByRole('button', { name: 'Wegschicken' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Gefährten' }).getByTitle('RK')).toHaveText('15');
  });

  test('Given ein Merkmal, das einen Wolf ruft, When es ausgelöst und der Wolf gewählt wird, Then steht er als Medaillon am Bild', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user, 'Zirkel der Probe');
    await tabs(page).getByRole('link', { name: 'Merkmale' }).click();
    await page.getByRole('button', { name: 'Auslösen' }).click();
    const dialog = page.getByRole('dialog', { name: 'Tierbund' });

    await dialog.getByRole('button', { name: /^Wolf/ }).click();
    await dialog.getByRole('button', { name: 'Auslösen' }).click();

    await expect(dialog).toBeHidden();
    await expect(card(page).getByRole('button', { name: 'Wolf öffnen' })).toBeVisible();
  });

  test('Given ein verwundeter Wolf mit Kampfprobe, When ein Platz des 1. Grades mit einer eingetippten 6 eingesetzt wird, Then heilt der Wolf', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Liora');
    await registerViaPage(page, user);
    await aDruidOfLevel2(page, user, 'Zirkel der Probe');
    await addFavorite(page, 'Wolf');
    await page.getByRole('button', { name: 'Verwandeln' }).click();
    const wolf = card(page).getByRole('progressbar', { name: 'TP Wolf' });
    await card(page).getByLabel('Betrag').fill('8');
    await card(page).getByRole('button', { name: 'Schaden', exact: true }).click();
    await expect(wolf).toHaveAttribute('aria-valuenow', '3');
    const healing = card(page).getByRole('form', { name: 'Kampfprobe' });

    await healing.getByLabel('Wurf (1W8)').fill('6');
    await healing.getByRole('button', { name: 'Heilen' }).click();

    await expect(wolf).toHaveAttribute('aria-valuenow', '9');
    await expect(healing.getByRole('combobox', { name: 'Zauberplatz' })).toContainText('1. Grad (2)');
  });
});
