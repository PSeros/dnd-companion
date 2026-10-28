import { expect, test } from '@playwright/test';
import { aUser, createCampaign, registerViaPage } from './support';

test.describe('Fähigkeiten', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Bruno'));
  });

  test('Given der Fähigkeiten-Katalog, When nach Barbar-Klassenmerkmalen gefiltert wird, Then führt Kampfrausch zur Detailseite', async ({
    page,
  }) => {
    await page.goto('/compendium/abilities');

    await page.getByRole('button', { name: '5e · 2014' }).click();
    await page.getByRole('button', { name: 'Klassenmerkmal', exact: true }).click();
    await page.getByRole('button', { name: 'Barbar' }).click();
    await expect(page.getByRole('status')).toHaveText('14 Fähigkeiten');
    await page.getByRole('link', { name: 'Kampfrausch', exact: true }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Kampfrausch' })).toBeVisible();
    await expect(page.getByText('Klassenmerkmal · Barbar · Stufe 1')).toBeVisible();
    await expect(page.getByText('Quelle: SRD 5.1 (deutsch) · CC-BY-4.0')).toBeVisible();
  });

  test('Given der Hexenmeister gewählt, When die Gruppe „Schauerliche Anrufung“ gewählt wird, Then erscheinen nur Anrufungen', async ({
    page,
  }) => {
    await page.goto('/compendium/abilities?regeln=2024');

    await page.getByRole('button', { name: 'Hexenmeister' }).click();
    await page.getByRole('button', { name: 'Schauerliche Anrufung', exact: true }).click();

    await expect(page.getByRole('status')).toHaveText('28 Fähigkeiten');
    await expect(page.getByRole('link', { name: 'Qualvoller Strahl' })).toBeVisible();
  });

  test('Given die Regeln von 2014, When das Volk Elf gewählt wird, Then gehören die Merkmale der Hochelfen dazu', async ({
    page,
  }) => {
    await page.goto('/compendium/abilities?regeln=2014');

    await page.getByRole('button', { name: 'Elf', exact: true }).click();

    await expect(page.getByRole('status')).toHaveText('6 Fähigkeiten');
    await expect(page.getByRole('link', { name: 'Trance', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Zaubertrick', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Hochelf', exact: true })).toBeVisible();
  });

  test('Given ein Talent in der Liste, When die Maus darüber fährt, Then zeigt der Tooltip Kategorie und Voraussetzung', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Hover gibt es nur mit Maus.');
    await page.goto('/compendium/abilities?q=ringer&regeln=2024');

    await page.getByRole('link', { name: 'Ringer', exact: true }).hover();

    const tooltip = page.getByTestId('rule-tooltip');
    await expect(tooltip).toContainText('Talent · Allgemein');
    await expect(tooltip).toContainText('min. 4. Stufe');
  });

  test('Given ein Abenteuer nach 2024er Regeln, When dort Herkunftstalente gesucht werden, Then erscheint Wachsam', async ({
    page,
  }) => {
    await createCampaign(page, { name: 'Herkunft', edition: '2024' });
    await page.getByRole('link', { name: 'Fähigkeiten' }).first().click();

    await page.getByRole('button', { name: 'Herkunft', exact: true }).click();

    await expect(page.getByRole('link', { name: 'Wachsam' })).toBeVisible();
    await expect(page.getByRole('status')).toHaveText('4 Fähigkeiten');
  });
});
