import { expect, test } from '@playwright/test';
import { aUser, createCampaign, registerViaPage } from './support';

test.describe('Kompendium', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Lesa'));
  });

  test('Given der Zauberkatalog, When „feuerb“ gesucht und auf 2014 eingeschränkt wird, Then bleiben beide Feuerbälle aus dem SRD 5.1', async ({
    page,
  }) => {
    await page.goto('/compendium/spells');

    await page.getByRole('searchbox', { name: 'Zauber suchen' }).fill('feuerb');
    await expect(page.getByRole('status')).toHaveText('4 Zauber');
    await page.getByRole('button', { name: '5e · 2014' }).click();

    await expect(page).toHaveURL(/q=feuerb.*regeln=2014/);
    await expect(page.getByRole('status')).toHaveText('2 Zauber');
    await expect(page.getByRole('link', { name: 'Spätzündender Feuerball' })).toBeVisible();
  });

  test('Given der ganze Zauberkatalog, When jemand herunterscrollt, einen Zauber öffnet und zurückgeht, Then stehen die nachgeladenen Zeilen noch da', async ({
    page,
  }) => {
    await page.goto('/compendium/spells?regeln=2014');
    const rows = page
      .getByRole('region', { name: 'Zauber' })
      .getByRole('listitem')
      .filter({ has: page.getByRole('link') });
    await expect(rows).toHaveCount(50);

    await rows.last().scrollIntoViewIfNeeded();
    await expect(rows.nth(60)).toBeAttached();
    const spell = rows.nth(60).getByRole('link');
    const name = await spell.innerText();
    await spell.click();
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
    await page.goBack();

    await expect(page.getByRole('link', { name, exact: true })).toBeInViewport();
  });

  test('Given Filter für Grad und Klasse, When beide gewählt sind, Then passen alle Treffer zu beiden', async ({
    page,
  }) => {
    await page.goto('/compendium/spells');

    await page.getByRole('button', { name: '3. Grad' }).click();
    await page.getByRole('button', { name: 'Paladin' }).click();

    await expect(page).toHaveURL(/grad=3.*klasse=paladin/);
    await expect(page.getByRole('link', { name: 'Magie bannen' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Feuerball', exact: true })).toHaveCount(0);
  });

  test('Given ein Zauber in beiden Regelversionen, When zwischen den Fassungen gewechselt wird, Then zeigt die Seite die jeweilige Quelle', async ({
    page,
  }) => {
    await page.goto('/compendium/spells?q=feuerball&regeln=2014');
    await page.getByRole('link', { name: 'Feuerball', exact: true }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Feuerball' })).toBeVisible();
    await expect(page.getByText('Hervorrufung · 3. Grad')).toBeVisible();
    await expect(page.getByText('Quelle: SRD 5.1 (deutsch) · CC-BY-4.0')).toBeVisible();

    await page.getByRole('navigation', { name: 'Fassung wählen' }).getByRole('link', { name: '5e · 2024' }).click();

    await expect(page).toHaveURL(/\/compendium\/spells\/feuerball\?regeln=2024$/);
    await expect(page.getByText('45 Meter')).toBeVisible();
    await expect(page.getByText('Quelle: SRD 5.2.1 (deutsch) · CC-BY-4.0')).toBeVisible();
  });

  test('Given ein Zaubername in der Liste, When die Maus darüber fährt, Then zeigt ein Tooltip die Kurzinfo', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Hover gibt es nur mit Maus – auf dem Handy führt der Link direkt zur Detailseite.');
    await page.goto('/compendium/spells?q=feuerball&regeln=2014');

    await page.getByRole('link', { name: 'Feuerball', exact: true }).hover();

    const tooltip = page.getByTestId('rule-tooltip');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toContainText('Hervorrufung · 3. Grad');
    await expect(tooltip).toContainText('45 m');
  });

  test('Given die Zustände, When auf 2024 gewechselt wird, Then gilt die neue Erschöpfungsregel', async ({ page }) => {
    await page.goto('/compendium/conditions');
    await expect(page.locator('article h2')).toHaveCount(15);
    await expect(page.getByRole('cell', { name: 'Tod' })).toBeVisible();

    await page.getByRole('link', { name: '5e · 2024' }).click();

    await expect(page.locator('article h2')).toHaveCount(15);
    await expect(page.locator('#erschoepfung')).toContainText('doppelter Höhe deiner Erschöpfungsstufen');
  });

  test('Given die Schnellsuche, When Strg+K gedrückt und „verst“ gesucht wird, Then führt der Treffer zum Zustand', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Tastenkürzel nur mit Tastatur.');
    await page.goto('/campaigns');

    await page.keyboard.press('Control+k');
    await page.getByPlaceholder('Wiki, Notizen, Zauber, Regeln …').fill('verst');
    await page.getByRole('option', { name: /Versteinert.*2014/ }).click();

    await expect(page).toHaveURL(/\/compendium\/conditions\?regeln=2014#versteinert$/);
  });

  test('Given die Schnellsuche, When „Bär“ gesucht und „weitere“ gewählt wird, Then zeigt sie alle Bären und keine Barbaren', async ({
    page,
  }) => {
    await page.goto('/campaigns');

    await page.getByRole('button', { name: 'Suchen' }).click();
    await page.getByPlaceholder('Wiki, Notizen, Zauber, Regeln …').fill('Bär');
    await page.getByRole('option', { name: /weitere/ }).click();

    await expect(page.getByRole('option', { name: /^Werbär/ })).toHaveCount(2);
    await expect(page.getByRole('option', { name: /Barbar/ })).toHaveCount(0);
  });

  test('Given ein Abenteuer nach 2024er Regeln, When dort ein Zauber gesucht wird, Then kommt er aus dem SRD 5.2.1', async ({
    page,
  }) => {
    await createCampaign(page, { name: 'Neue Regeln', edition: '2024' });
    await page.goto(`${page.url()}/spells`);

    await page.getByRole('searchbox', { name: 'Zauber suchen' }).fill('segnen');
    await page.getByRole('link', { name: 'Segnen' }).click();

    await expect(page).toHaveURL(/\/campaigns\/[0-9a-f-]+\/spells\/segnen$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Segnen' })).toBeVisible();
    await expect(page.getByText('Quelle: SRD 5.2.1 (deutsch) · CC-BY-4.0')).toBeVisible();
  });
});
