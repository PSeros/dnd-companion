import { expect, test } from '@playwright/test';
import { aUser, createCampaign, registerViaPage } from './support';

/** Das Testpaket liegt in e2e/fixtures/content-packs und wird über CONTENT_PACKS_DIR geladen. */
test.describe('Inhaltspakete', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Pia'));
  });

  test('Given ein Inhaltspaket auf dem Server, When es als Quelle gewählt wird, Then steht sein Zauber mit dem Paket als Quelle bereit', async ({
    page,
  }) => {
    await page.goto('/compendium/spells');

    await page.getByRole('button', { name: 'Testpaket' }).click();
    await expect(page.getByRole('status')).toHaveText('2 Zauber');
    await page.getByRole('link', { name: 'Funkenregen' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Funkenregen' })).toBeVisible();
    await expect(page.getByText('Quelle: Inhaltspaket „Testpaket“')).toBeVisible();
  });

  test('Given ein Paketzauber, der einen SRD-Zauber unter anderem Namen ersetzt, When nach beiden gesucht wird, Then steht nur der Paketzauber in der Liste', async ({
    page,
  }) => {
    await page.goto('/compendium/spells?regeln=2024');

    await page.getByRole('searchbox', { name: 'Zauber suchen' }).fill('hand');

    await expect(page.getByRole('link', { name: 'Geisterhand' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Magierhand' })).toHaveCount(0);
  });

  test('Given ein Abenteuer nach 2024er Regeln, When die Gruppen des Klerikers gezeigt werden, Then gehört die Unterklasse aus dem Paket dazu', async ({
    page,
  }) => {
    await createCampaign(page, { name: 'Böen', edition: '2024' });
    await page.getByRole('link', { name: 'Fähigkeiten' }).first().click();

    await page.getByRole('button', { name: 'Kleriker' }).click();
    await page.getByRole('button', { name: 'Domäne der Böen' }).click();

    await expect(page.getByRole('status')).toHaveText('1 Fähigkeit');
    await expect(page.getByRole('link', { name: 'Sturmzorn' })).toBeVisible();
  });

  test('Given ein Abenteuer nach 2014er Regeln, When der Zauberkatalog öffnet, Then wird das 2024er Paket nicht angeboten', async ({
    page,
  }) => {
    await createCampaign(page, { name: 'Alte Regeln', edition: '2014' });
    await page.getByRole('link', { name: 'Zauber' }).first().click();

    await expect(page.getByRole('button', { name: 'Homebrew' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Testpaket' })).toHaveCount(0);
  });

  test('Given eine Spezies aus dem Paket, When die Spezies von 2024 gezeigt werden, Then steht sie mit Merkmal und Paket als Quelle bereit', async ({
    page,
  }) => {
    await page.goto('/compendium/species?regeln=2024');

    await page.getByRole('link', { name: /^Sternenkind/ }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Sternenkind' })).toBeVisible();
    await expect(page.getByText('Mittelgroß oder Klein')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sternenglanz' })).toBeVisible();
    await expect(page.getByText('Quelle: Inhaltspaket „Testpaket“')).toBeVisible();
  });

  test('Given ein Hintergrund aus dem Paket, When er geöffnet wird, Then nennt er Attribute und verlinkt sein Herkunftstalent', async ({
    page,
  }) => {
    await page.goto('/compendium/backgrounds?regeln=2024');

    await page.getByRole('link', { name: /^Wanderer/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Wanderer' })).toBeVisible();
    await expect(page.getByText('Stärke, Geschicklichkeit, Weisheit')).toBeVisible();
    await page.getByRole('link', { name: 'Wachsam' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Wachsam' })).toBeVisible();
  });
});
