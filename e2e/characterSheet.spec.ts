import { fileURLToPath } from 'node:url';
import { expect, type Page, test } from '@playwright/test';
import { aUser, createHighElfWizard, openCharacterSettings, registerViaPage } from './support';

const PORTRAIT = fileURLToPath(new URL('./fixtures/portrait.png', import.meta.url));

/** Rauschen lässt sich kaum komprimieren – so wird das JPEG so groß wie ein echtes Handyfoto oder größer. */
async function aNoisyPhoto(page: Page, size: { width: number; height: number }): Promise<Buffer> {
  const base64 = await page.evaluate(async ({ width, height }) => {
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d');
    const pixels = new ImageData(width, height);
    for (let offset = 0; offset < pixels.data.length; offset += 65_536) {
      crypto.getRandomValues(pixels.data.subarray(offset, offset + 65_536));
    }
    for (let alpha = 3; alpha < pixels.data.length; alpha += 4) {
      pixels.data[alpha] = 255;
    }
    context?.putImageData(pixels, 0, 0);
    const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 1 });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += 32_768) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 32_768));
    }
    return btoa(binary);
  }, size);
  return Buffer.from(base64, 'base64');
}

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

  test('Given ein Charakter, When die Einstellungen offen sind, Then liegen Bearbeiten und Löschen nur dort', async ({
    page,
  }) => {
    const card = page.getByRole('complementary', { name: 'Charakterkarte' });

    await openCharacterSettings(page);

    await expect(card.getByRole('link', { name: 'Bearbeiten' })).toHaveCount(0);
    await expect(card.getByRole('button', { name: 'Löschen' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Löschen' })).toBeVisible();
  });

  test('Given ein Bild, When es in den Einstellungen gewechselt und entfernt wird, Then bietet die Karte erst danach wieder das Hochladen an', async ({
    page,
  }) => {
    const portrait = page.getByRole('img', { name: 'Bild von Elaria' });
    const upload = page.getByLabel('Bild hochladen');
    await upload.setInputFiles(PORTRAIT);
    await expect(portrait).toBeVisible();
    await expect(upload).toHaveCount(0);
    await openCharacterSettings(page);
    const firstSource = (await portrait.getAttribute('src')) ?? '';

    await page.getByLabel('Bild ändern').setInputFiles(PORTRAIT);
    await expect(portrait).not.toHaveAttribute('src', firstSource);
    await page.getByRole('button', { name: 'Bild entfernen' }).click();

    await expect(portrait).toHaveCount(0);
    await expect(upload).toBeAttached();
    await expect(page.getByLabel('Bild ändern')).toHaveCount(0);
  });

  test('Given ein Handyfoto über der Anfragegrenze, When es hochgeladen wird, Then verkleinert der Browser es vorher', async ({
    page,
  }) => {
    const photo = await aNoisyPhoto(page, { width: 3000, height: 4000 });
    expect(photo.length).toBeGreaterThan(4.5 * 1024 * 1024);

    await page.getByLabel('Bild hochladen').setInputFiles({ name: 'foto.jpg', mimeType: 'image/jpeg', buffer: photo });

    await expect(page.getByRole('img', { name: 'Bild von Elaria' })).toBeVisible();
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

  test('Given der Reiter Notizen, When Sprachen eingetragen werden, Then stehen sie nach dem Neuladen noch da', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Notizen' }).click();
    await page.getByLabel('Sprachen').fill('Gemeinsprache, Elfisch, Sylvanisch');
    await page.getByRole('button', { name: 'Notizen speichern' }).click();
    await expect(page.getByText('Notizen gespeichert.')).toBeVisible();

    await page.reload();

    await expect(page.getByLabel('Sprachen')).toHaveValue('Gemeinsprache, Elfisch, Sylvanisch');
  });
});
