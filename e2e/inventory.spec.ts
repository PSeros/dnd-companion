import { expect, type Locator, type Page, test } from '@playwright/test';
import { aUser, createCampaign, createHighElfWizard, registerViaPage } from './support';

async function openInventory(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Inventar' }).click();
  await expect(page).toHaveURL(/reiter=inventar/);
}

/** Sucht im Dialog „Gegenstand hinzufügen“ und fügt den ersten Treffer hinzu. */
async function addFromTreasury(page: Page, name: string): Promise<void> {
  const dialog = page.getByRole('dialog', { name: 'Gegenstand hinzufügen' });
  if (!(await dialog.isVisible())) {
    await page.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
  }
  await dialog.getByLabel('In der Schatzkammer suchen').fill(name);
  await dialog
    .getByRole('button', { name: new RegExp(`^${name}`) })
    .first()
    .click();
  await dialog.getByRole('button', { name: /^(Hinzufügen|Inhalt hinzufügen)$/ }).click();
  await expect(dialog.getByRole('status')).toHaveText(`Hinzugefügt: ${name}`);
}

function tileOf(page: Page, name: string): Locator {
  return page.getByRole('listitem').filter({ has: page.getByRole('link', { name: `${name}: Karte zeigen` }) });
}

/** Hält erst kurz – am Handy beginnt das Ziehen erst dann – und zieht in kleinen Schritten */
async function drag(page: Page, source: Locator, target: Locator): Promise<void> {
  // Lädt der Bogen nach dem letzten Hinzufügen noch neu, verwirft das neue Rendern den laufenden Zug.
  await page.waitForLoadState('networkidle');
  // Am Rand scrollt die Seite beim Ziehen mit, das Ziel würde wegrutschen.
  await source.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const from = await source.boundingBox();
  const to = await target.boundingBox();
  if (from === null || to === null) {
    throw new Error('Kachel nicht sichtbar');
  }
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(400);
  await page.mouse.move(from.x + from.width / 2 + 12, from.y + from.height / 2 + 12, { steps: 4 });
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 });
  await page.mouse.up();
}

function armorClassOnCard(page: Page) {
  return page
    .getByRole('complementary', { name: 'Charakterkarte' })
    .locator('dl > div', { has: page.getByText('Rüstungsklasse', { exact: true }) })
    .locator('dd');
}

test.describe('Inventar', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Brakka'));
    await createHighElfWizard(page, 'Elaria');
    await openInventory(page);
  });

  test('Given ein leeres Inventar, When ein Kettenhemd hinzukommt, Then liegt es am Körper und hebt die RK', async ({
    page,
  }) => {
    await expect(armorClassOnCard(page)).toHaveText('13');

    await addFromTreasury(page, 'Kettenhemd');
    await page.keyboard.press('Escape');

    const body = page.getByRole('region', { name: 'Am Körper' });
    await expect(body.getByText('Kettenhemd', { exact: true })).toBeVisible();
    await expect(armorClassOnCard(page)).toHaveText('15');
  });

  test('Given ein angelegtes Kettenhemd, When eine Lederrüstung dazukommt und angelegt wird, Then zählt nur sie', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Kettenhemd');
    await addFromTreasury(page, 'Lederrüstung');
    await page.keyboard.press('Escape');
    await expect(armorClassOnCard(page)).toHaveText('15');

    await page.getByRole('button', { name: 'Lederrüstung anlegen' }).click();

    await expect(page.getByRole('button', { name: 'Kettenhemd anlegen' })).toHaveAttribute('aria-pressed', 'false');
    await expect(armorClassOnCard(page)).toHaveText('14');
  });

  test('Given eine Entdeckerausrüstung, When sie hinzukommt, Then liegen die Fackeln im Rucksack und lassen sich zählen', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Entdeckerausrüstung');
    await page.keyboard.press('Escape');
    const backpack = page.getByRole('region', { name: 'Rucksack' });

    await backpack.getByRole('button', { name: 'Fackel: eins mehr' }).click();

    await expect(backpack.getByRole('listitem').filter({ hasText: 'Fackel' })).toContainText('11');
  });

  test('Given ein Dolch und ein leerer Rucksack am Körper, When der Dolch auf den Rucksack gezogen wird, Then liegt er darin', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Dolch');
    await addFromTreasury(page, 'Rucksack');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    await drag(page, tileOf(page, 'Dolch'), tileOf(page, 'Rucksack'));

    const dagger = page.getByRole('region', { name: 'Rucksack' }).getByText('Dolch', { exact: true });
    await expect(dagger).toBeVisible();
    // Die Kachel zeigt den Zug schon vor dem Speichern; zu frühes Neuladen sähe noch den alten Stand.
    await expect(async () => {
      await page.reload();
      await expect(dagger).toBeVisible({ timeout: 1000 });
    }).toPass();
  });

  test('Given 5 PM, When 12 GM gezahlt werden, Then bietet der Geldbeutel das Wechseln an', async ({ page }) => {
    const booking = page.getByLabel('Münzen buchen, etwa −12 GM oder 30 SM');
    await booking.fill('5 PM');
    await booking.press('Enter');
    await expect(page.getByRole('region', { name: 'Münzen' })).toContainText('5PM');

    await booking.fill('−12 GM');
    await booking.press('Enter');
    await page.getByRole('button', { name: 'Wechseln und zahlen' }).click();

    await expect(page.getByRole('region', { name: 'Münzen' })).toContainText('3PM');
    await expect(page.getByRole('region', { name: 'Münzen' })).toContainText('8GM');
  });

  test('Given ein Dolch mit Stern, When die Übersicht offen ist, Then steht er unter den Favoriten mit Angriff', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Dolch');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Dolch als Favorit markieren' }).first().click();
    await expect(page.getByRole('button', { name: 'Dolch aus den Favoriten nehmen' }).first()).toBeVisible();

    await page.getByRole('link', { name: 'Übersicht' }).click();

    const favorites = page.locator('section', { has: page.getByRole('heading', { name: 'Favoriten' }) });
    await expect(favorites.getByRole('link', { name: /Dolch/ })).toContainText('+5 · 1W4+3 Stich');
  });

  test('Given ein Ring des Schutzes, When er eingestimmt wird, Then zählt die Einstimmung und die RK steigt', async ({
    page,
  }) => {
    await addFromTreasury(page, 'Ring des Schutzes');
    await page.keyboard.press('Escape');
    await page.getByRole('link', { name: 'Ring des Schutzes: Karte zeigen' }).click();

    await page.getByRole('article', { name: 'Ring des Schutzes' }).getByRole('button', { name: 'Einstimmen' }).click();

    await expect(page.getByText('1 / 3')).toBeVisible();
    await expect(armorClassOnCard(page)).toHaveText('14');
  });
});

test.describe('Schatzkammer', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
  });

  test('Given die Schatzkammer, When nach einem Ring gesucht wird, Then zeigt die Detailseite Seltenheit und Einstimmung', async ({
    page,
  }) => {
    await page.goto('/compendium/items?regeln=2014&magie=ja');
    await page.getByLabel('Gegenstand suchen').fill('Ring des Schutzes');
    await expect(page.getByRole('status')).toHaveText('1 Gegenstand');

    await page.getByRole('link', { name: 'Ring des Schutzes', exact: true }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Ring des Schutzes' })).toBeVisible();
    await expect(page.getByText('Ring · selten · erfordert Einstimmung')).toBeVisible();
  });
});

test.describe('Optionale Regeln', () => {
  test('Given die SL, When sie die Variante Belastung wählt, Then bleibt die Wahl nach dem Neuladen', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
    await createCampaign(page, { name: 'Grabmal der Vernichtung', edition: '2014' });
    await page.goto(`${page.url()}/rules`);

    await page.getByLabel(/Variante: Belastung/).check();
    await page.getByRole('button', { name: 'Speichern' }).click();
    await expect(page.getByText('Gespeichert.')).toBeVisible();
    await page.reload();

    await expect(page.getByLabel(/Variante: Belastung/)).toBeChecked();
  });
});
