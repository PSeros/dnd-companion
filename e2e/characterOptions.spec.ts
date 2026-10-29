import { expect, test } from '@playwright/test';
import { aUser, registerViaPage } from './support';

test.describe('Klassen, Völker und Hintergründe', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Kira'));
  });

  test('Given der Klassenkatalog, When der Barbar geöffnet wird, Then führen Hauptmerkmale und Klassentabelle zur Unterklasse', async ({
    page,
  }) => {
    await page.goto('/compendium/classes');

    await page.getByRole('link', { name: /^Barbar/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Barbar' })).toBeVisible();
    await expect(page.getByText('W12 pro Stufe')).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Meister der Wildnis' })).toBeVisible();
    await page.getByRole('link', { name: 'Pfad des Berserkers' }).click();

    await expect(page).toHaveURL(/\/compendium\/abilities\?regeln=2014&klasse=barbarian&gruppe=Pfad\+des\+Berserkers$/);
    await expect(page.getByRole('link', { name: 'Raserei' })).toBeVisible();
  });

  test('Given eine Klasse nach 2014, When auf 2024 gewechselt wird, Then zeigt die Klassentabelle die Waffenbeherrschung', async ({
    page,
  }) => {
    await page.goto('/compendium/classes/barbar?regeln=2014');

    await page.getByRole('navigation', { name: 'Fassung wählen' }).getByRole('link', { name: '5e · 2024' }).click();

    await expect(page).toHaveURL(/\/compendium\/classes\/barbar\?regeln=2024$/);
    await expect(page.getByRole('columnheader', { name: 'Waffenbeherrschung' })).toBeVisible();
    await expect(page.getByText('Quelle: SRD 5.2.1 (deutsch) · CC-BY-4.0')).toBeVisible();
  });

  test('Given die Völker von 2014, When der Elf geöffnet wird, Then stehen Erhöhung, Merkmale und die Unterart Hochelf darauf', async ({
    page,
  }) => {
    await page.goto('/compendium/species');

    await page.getByRole('link', { name: /^Elf/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Elf' })).toBeVisible();
    await expect(page.getByText('Geschicklichkeit +2')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Trance' })).toBeVisible();
    await page.getByRole('link', { name: 'Hochelf', exact: true }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Hochelf' })).toBeVisible();
    await expect(page.getByText('Unterart von Elf')).toBeVisible();
  });

  test('Given die Hintergründe von 2024, When der Akolyth geöffnet wird, Then führt das Herkunftstalent zu seiner Beschreibung', async ({
    page,
  }) => {
    await page.goto('/compendium/backgrounds?regeln=2024');

    await page.getByRole('link', { name: /^Akolyth/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Akolyth' })).toBeVisible();
    await expect(page.getByText('Intelligenz, Weisheit, Charisma')).toBeVisible();
    await page.getByRole('link', { name: 'Eingeweihter der Magie (Kleriker)' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Eingeweihter der Magie' })).toBeVisible();
  });

  test('Given die Schnellsuche, When „hochelf“ gesucht wird, Then führt der Treffer zur Unterart', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Tastenkürzel nur mit Tastatur.');
    await page.goto('/campaigns');

    await page.keyboard.press('Control+k');
    await page.getByPlaceholder('Zauber, Fähigkeiten, Klassen, Abenteuer …').fill('hochelf');
    await page.getByRole('option', { name: /Hochelf.*Elf.*2014/ }).click();

    await expect(page).toHaveURL(/\/compendium\/species\/hochelf\?regeln=2014$/);
  });
});
