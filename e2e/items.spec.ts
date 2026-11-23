import { expect, type Locator, type Page, test } from '@playwright/test';
import { aUser, buildSoulAmulet, createHighElfWizard, registerViaPage } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function itemCard(page: Page, name: string): Locator {
  return page.getByRole('article', { name });
}

async function openInventory(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Inventar' }).click();
  await expect(page).toHaveURL(/reiter=inventar/);
}

/** Öffnet im Dialog „Gegenstand hinzufügen“ den ersten Treffer; Felder je Exemplar füllt der Test danach. */
async function pickFromTreasury(page: Page, name: string): Promise<Locator> {
  const dialog = page.getByRole('dialog', { name: 'Gegenstand hinzufügen' });
  if (!(await dialog.isVisible())) {
    await page.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
  }
  await dialog.getByLabel('In der Schatzkammer suchen').fill(name);
  await dialog
    .getByRole('button', { name: new RegExp(`^${name}`) })
    .first()
    .click();
  return dialog;
}

async function addFromTreasury(page: Page, name: string): Promise<void> {
  const dialog = await pickFromTreasury(page, name);
  await confirmAdd(dialog, name);
}

async function confirmAdd(dialog: Locator, name: string): Promise<void> {
  await dialog.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
  await expect(dialog.getByRole('status')).toHaveText(`Hinzugefügt: ${name}`);
  await dialog.page().keyboard.press('Escape');
}

async function damage(page: Page, amount: number): Promise<void> {
  await card(page).getByLabel('Betrag').fill(String(amount));
  await card(page).getByRole('button', { name: 'Schaden', exact: true }).click();
}

function hitPoints(page: Page): Locator {
  return card(page).getByRole('progressbar', { name: 'Trefferpunkte' });
}

/** Ein Magier der 1. Stufe mit 7 TP nach den Regeln von 2014; das Probepaket hat das Seelenamulett. */
test.describe('Gegenstände benutzen', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Brakka'));
    await createHighElfWizard(page, 'Elaria');
    await openInventory(page);
  });

  test('Given drei Heiltränke als Favorit und 2 TP, When einer aus der Übersicht getrunken wird, Then heilt er und zwei bleiben', async ({
    page,
  }) => {
    const dialog = await pickFromTreasury(page, 'Heiltrank');
    await dialog.getByLabel('Anzahl').fill('3');
    await confirmAdd(dialog, 'Heiltrank');
    await itemCard(page, 'Heiltrank').getByRole('button', { name: 'Heiltrank als Favorit markieren' }).click();
    await page.getByRole('link', { name: 'Übersicht' }).click();
    await damage(page, 5);
    const favorites = page.getByRole('list', { name: 'Favoriten' });

    await favorites.getByRole('button', { name: 'Trinken' }).click();
    const potion = page.getByRole('dialog', { name: 'Heiltrank' });
    await potion.getByPlaceholder('Betrag').fill('4');
    await potion.getByRole('button', { name: 'Trinken' }).click();

    await expect(hitPoints(page)).toHaveAttribute('aria-valuenow', '6');
    await expect(favorites.getByText('× 2')).toBeVisible();
  });

  test('Given ein eingestimmter Stab der Heilung, When Wunden heilen auf dem 2. Grad gewirkt wird, Then kostet es 2 Ladungen', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Stab der Heilung');
    const staff = itemCard(page, 'Stab der Heilung');
    await staff.getByRole('button', { name: 'Einstimmen' }).click();

    await staff.getByRole('button', { name: 'Wirken' }).first().click();
    const dialog = page.getByRole('dialog', { name: 'Wunden heilen' });
    await dialog.getByRole('button', { name: /^2\. Grad/ }).click();
    await dialog.getByPlaceholder('Betrag').fill('5');
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(staff.getByText('8 / 10')).toBeVisible();
  });

  test('Given ein leerer Stab der Heilung, When bei der langen Rast eine 7 für das Morgengrauen eingetippt wird, Then hat er 7 Ladungen', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Stab der Heilung');
    const staff = itemCard(page, 'Stab der Heilung');
    await staff.getByRole('button', { name: 'Stab der Heilung: 1 abhaken' }).click();
    await expect(staff.getByText('0 / 10')).toBeVisible();

    await card(page).getByRole('button', { name: 'Rasten' }).click();
    const rest = page.getByRole('dialog', { name: 'Rasten' });
    await rest.getByRole('radio', { name: 'Lange Rast' }).click();
    await rest.getByLabel('Stab der Heilung: 1W6+4').fill('7');
    await rest.getByRole('button', { name: 'Lange Rast beenden' }).click();

    await expect(staff.getByText('7 / 10')).toBeVisible();
  });

  test('Given ein Seelenamulett am Körper, When 6 Schaden eingetragen werden, Then sammelt es auf Klick 3 Punkte', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Seelenamulett');
    const amulet = itemCard(page, 'Seelenamulett');
    await expect(amulet.getByRole('button', { name: 'Angelegt' })).toBeVisible();
    await damage(page, 6);

    const offer = card(page).getByRole('region', { name: 'Seelenamulett' });
    await expect(offer.getByText('+3')).toBeVisible();
    await offer.getByRole('button', { name: 'Sammeln', exact: true }).click();

    await expect(offer).toBeHidden();
    await expect(amulet.getByText('3 / 20')).toBeVisible();
  });

  test('Given ein eigener Gegenstand mit +1 auf Wahrnehmung, When er angelegt ist, Then steigt die passive Wahrnehmung um 1', async ({
    page,
  }) => {
    const passive = card(page)
      .getByText('Passive Wahrnehmung', { exact: true })
      .locator('xpath=following-sibling::*[1]');
    const before = Number(await passive.textContent());
    await page.getByRole('link', { name: 'Neuer Gegenstand' }).click();
    await page.getByRole('button', { name: 'Wundersamer Gegenstand' }).click();
    await page.getByLabel('Name', { exact: true }).fill('Auge des Wächters');
    await page.getByRole('group', { name: 'Baustein hinzufügen' }).getByRole('button', { name: 'Passiv' }).click();
    const block = page.getByRole('region', { name: 'Passiv' });
    await block.getByRole('combobox', { name: /^Art der Wirkung/ }).selectOption({ label: 'W20-Bonus' });
    await block.getByRole('combobox', { name: /^Würfe/ }).selectOption({ label: 'Attributswürfe' });
    await block.getByRole('combobox', { name: /^Fertigkeit/ }).selectOption({ label: 'Wahrnehmung' });
    await block.getByLabel('Zahl').fill('1');
    await block.getByRole('button', { name: 'Wirkung hinzufügen' }).click();
    await page.getByRole('button', { name: 'Anlegen' }).click();
    await expect(itemCard(page, 'Auge des Wächters')).toBeVisible();

    await expect(passive).toHaveText(String(before + 1));
  });

  test('Given ein selbst gebautes Seelenamulett mit 3 gesammelten Punkten, When es freigesetzt wird, Then gibt es 3 temporäre TP und ist leer', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Neuer Gegenstand' }).click();
    await buildSoulAmulet(page);
    await page.getByRole('button', { name: 'Anlegen' }).click();
    const amulet = itemCard(page, 'Seelenamulett');
    await expect(amulet.getByText('0 / 20', { exact: true })).toBeVisible();
    await damage(page, 6);
    const offer = card(page).getByRole('region', { name: 'Seelenamulett' });
    await offer.getByRole('button', { name: 'Sammeln', exact: true }).click();
    await expect(amulet.getByText('3 / 20', { exact: true })).toBeVisible();

    await amulet.getByRole('button', { name: 'Freisetzen' }).click();
    await page.getByRole('dialog', { name: 'Seelenamulett' }).getByRole('button', { name: 'Freisetzen' }).click();

    await expect(card(page).getByRole('region', { name: 'Trefferpunkte' }).getByText('+3')).toBeVisible();
    await expect(amulet.getByText('0 / 20', { exact: true })).toBeVisible();
  });

  test('Given eine eingestimmte Flammenzunge, When sie entzündet wird, Then trägt das Bild ihr Zeichen und der Schaden 2W6 Feuer', async ({
    page,
  }) => {
    const dialog = await pickFromTreasury(page, 'Flammenzunge');
    await dialog.getByRole('combobox', { name: /^Grundlage/ }).selectOption({ label: 'Langschwert' });
    await confirmAdd(dialog, 'Flammenzunge');
    const sword = itemCard(page, 'Flammenzunge (Langschwert)');
    await sword.getByRole('button', { name: 'Einstimmen' }).click();

    await sword.getByRole('button', { name: 'Flammenzunge (Langschwert) schalten' }).click();

    await expect(
      card(page).getByRole('group', { name: 'Aktive Effekte' }).getByRole('button', { name: 'Flammenzunge öffnen' }),
    ).toBeVisible();
    await expect(sword.getByText(/2W6 Feuer/).first()).toBeVisible();
  });

  test('Given die Schatzkammer, When eine Zauberschriftrolle mit Magisches Geschoss hinzukommt, Then wirkt sie mit SG 13 und Angriff +5', async ({
    page,
  }) => {
    const dialog = await pickFromTreasury(page, 'Zauberschriftrolle');
    await dialog.getByRole('combobox', { name: /^Zauber/ }).selectOption({ label: 'Magisches Geschoss (1. Grad)' });
    await confirmAdd(dialog, 'Zauberschriftrolle');

    const scroll = itemCard(page, 'Zauberschriftrolle (Magisches Geschoss)');
    await expect(scroll.getByText('1. Grad · SG 13 · Angriff +5')).toBeVisible();
    await expect(scroll.getByRole('button', { name: 'Wirken' })).toBeVisible();
  });

  test('Given die Schatzkammer, When ein Trank des Widerstands mit der Sorte Feuer hinzukommt, Then heißt er danach und lässt sich trinken', async ({
    page,
  }) => {
    const dialog = await pickFromTreasury(page, 'Trank des Widerstands');
    await dialog.getByRole('combobox', { name: /^Sorte/ }).selectOption('Feuer');
    await confirmAdd(dialog, 'Trank des Widerstands');

    const potion = itemCard(page, 'Trank des Widerstands (Feuer)');
    await expect(potion.getByRole('button', { name: 'Trinken' })).toBeVisible();
  });
});
