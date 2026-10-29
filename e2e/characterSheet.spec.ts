import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { aUser, createHighElfWizard, registerViaPage } from './support';

const PORTRAIT = fileURLToPath(new URL('./fixtures/portrait.png', import.meta.url));

test.describe('Charakterbogen', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Sira'));
    await createHighElfWizard(page, 'Elaria');
  });

  test('Given ein neuer Charakter, When die Übersicht offen ist, Then zeigen Karte und Bento-Grid seine Werte', async ({
    page,
  }) => {
    const card = page.getByRole('complementary', { name: 'Charakterkarte' });

    await expect(card.getByText('Hochelf · Magier 1')).toBeVisible();
    await expect(card.getByRole('progressbar', { name: 'Trefferpunkte' })).toHaveAttribute('aria-valuenow', '7');
    await expect(page.getByRole('heading', { name: 'Zauberplätze' })).toBeVisible();
    await expect(page.getByText('2 von 2 übrig')).toBeAttached();
    await expect(page.getByRole('heading', { name: 'Aktive Effekte' })).toBeVisible();
  });

  test('Given ein Charakter ohne Bild, When ein Bild hochgeladen wird, Then zeigen Karte und Liste es', async ({
    page,
  }) => {
    await page.getByLabel('Bild hochladen').setInputFiles(PORTRAIT);

    await expect(page.getByRole('img', { name: 'Bild von Elaria' })).toBeVisible();
    await page.getByRole('link', { name: 'Zurück zu meinen Charakteren' }).click();
    await expect(page.locator('a[href^="/characters/"] img')).toHaveCount(1);
  });

  test('Given der Reiter Merkmale, When nach Volk gefiltert wird, Then stehen dort die Merkmale des Hochelfen', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Merkmale' }).click();
    await page.getByRole('link', { name: 'Volk/Spezies' }).click();

    await expect(page).toHaveURL(/reiter=merkmale&gruppe=species/);
    await expect(page.getByText('Dunkelsicht', { exact: true })).toBeVisible();
    await expect(page.getByText('Zaubertrick', { exact: true })).toBeVisible();
    await expect(page.getByText('Arkane Erholung', { exact: true })).toHaveCount(0);
  });

  test('Given der Reiter Notizen, When eine Bindung gespeichert wird, Then steht sie nach dem Neuladen noch da', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Notizen' }).click();
    await page.getByLabel('Bindungen').fill('Der Tempel meiner Kindheit');
    await page.getByRole('button', { name: 'Notizen speichern' }).click();
    await expect(page.getByText('Notizen gespeichert.')).toBeVisible();

    await page.reload();

    await expect(page.getByLabel('Bindungen')).toHaveValue('Der Tempel meiner Kindheit');
  });
});
