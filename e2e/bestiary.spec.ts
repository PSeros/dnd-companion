import { expect, type Page, test } from '@playwright/test';
import { aUser, registerViaPage } from './support';

function cardValue(page: Page, label: string) {
  return page
    .getByRole('complementary', { name: 'Wertekasten' })
    .locator('div', { has: page.getByText(label, { exact: true }) })
    .locator('dd')
    .first();
}

test.describe('Bestiarium', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Thorn'));
  });

  test('Given das Bestiarium, When Tiere bis HG 1/4 nach 2014er Regeln nach „wolf“ durchsucht werden, Then bleiben Wolf und Riesenwolfsspinne', async ({
    page,
  }) => {
    await page.goto('/compendium/monsters');

    await page.getByRole('button', { name: '5e · 2014' }).click();
    await page.getByRole('button', { name: 'Tier', exact: true }).click();
    await page.getByLabel('bis').selectOption({ label: '1/4' });
    await page.getByRole('searchbox', { name: 'Monster suchen' }).fill('wolf');

    await expect(page).toHaveURL(/q=wolf.*regeln=2014.*typ=beast.*hg-bis=1%2F4/);
    await expect(page.getByRole('status')).toHaveText('2 Monster');
    await expect(page.getByRole('link', { name: 'Wolf', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Riesenwolfsspinne' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Schreckenswolf' })).toHaveCount(0);
  });

  test('Given das Bestiarium, When Tiere nach 2014er Regeln auf Graben gefiltert werden, Then bleiben Dachs und Riesendachs', async ({
    page,
  }) => {
    await page.goto('/compendium/monsters?regeln=2014&typ=beast');

    await page.getByRole('button', { name: 'Graben' }).click();

    await expect(page).toHaveURL(/bewegung=burrow/);
    await expect(page.getByRole('status')).toHaveText('2 Monster');
    await expect(page.getByRole('link', { name: 'Dachs', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Riesendachs' })).toBeVisible();
  });

  test('Given Wolf und Riesenwolfsspinne, When nur normale Bewegung gefragt ist, Then bleibt der Wolf', async ({
    page,
  }) => {
    await page.goto('/compendium/monsters?q=wolf&regeln=2014&typ=beast&hg-bis=1%2F4');

    await page.getByRole('button', { name: 'Nur normal' }).click();

    await expect(page).toHaveURL(/bewegung=walkOnly/);
    await expect(page.getByRole('status')).toHaveText('1 Monster');
    await expect(page.getByRole('link', { name: 'Wolf', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Riesenwolfsspinne' })).toHaveCount(0);
  });

  test('Given der Wolf, When sein Wertekasten geöffnet wird, Then zeigt die Karte RK und TP und der Biss seinen Schaden', async ({
    page,
  }) => {
    await page.goto('/compendium/monsters?q=wolf&regeln=2014');
    await page.getByRole('link', { name: 'Wolf', exact: true }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Wolf' })).toBeVisible();
    await expect(cardValue(page, 'Rüstungsklasse')).toHaveText('13');
    await expect(cardValue(page, 'Trefferpunkte')).toHaveText('11');
    const bite = page.getByRole('heading', { level: 3, name: /^Biss/ });
    await expect(bite).toContainText('+4');
    await expect(bite).toContainText('7 (2W4+2) Stich');
  });

  test('Given ein Monster in beiden Regelversionen, When zur Fassung 2024 gewechselt wird, Then gelten deren Werte', async ({
    page,
  }) => {
    await page.goto('/compendium/monsters/wolf?regeln=2014');

    await page.getByRole('navigation', { name: 'Fassung wählen' }).getByRole('link', { name: '5e · 2024' }).click();

    await expect(page).toHaveURL(/\/compendium\/monsters\/wolf\?regeln=2024$/);
    await expect(cardValue(page, 'Rüstungsklasse')).toHaveText('12');
    await expect(page.getByText('Quelle: SRD 5.2.1 (deutsch) · CC-BY-4.0')).toBeVisible();
  });

  test('Given ein Tier mit Hintergrund im SRD 5.1, When es geöffnet wird, Then steht der Hintergrund getrennt von den Aktionen', async ({
    page,
  }) => {
    await page.goto('/compendium/monsters/blutfalke?regeln=2014');

    await expect(page.getByRole('heading', { level: 2, name: 'Hintergrund' })).toBeVisible();
    await expect(page.getByText(/^Der Blutfalke wurde nach seinem tiefroten Gefieder/)).toBeVisible();
  });

  test('Given die Schnellsuche, When Strg+K gedrückt und „abol“ gesucht wird, Then führt der Treffer zum Aboleth', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Tastenkürzel nur mit Tastatur.');
    await page.goto('/compendium');

    await page.keyboard.press('Control+k');
    await page.getByPlaceholder('Zauber, Fähigkeiten, Klassen, Abenteuer …').fill('abol');
    await page.getByRole('option', { name: /Aboleth.*2014/ }).click();

    await expect(page).toHaveURL(/\/compendium\/monsters\/aboleth\?regeln=2014$/);
  });
});
