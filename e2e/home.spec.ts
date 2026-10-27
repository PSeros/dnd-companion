import { expect, test } from '@playwright/test';

test.describe('Startseite', () => {
  test('Given ein Besucher, When er die Startseite öffnet, Then sieht er App-Name und Kernbereiche', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Abenteuer-Companion' })).toBeVisible();
    for (const area of ['Charaktere', 'Kampf', 'Zauber & Fähigkeiten', 'Wiki', 'Sessions', 'Notizen']) {
      await expect(page.getByRole('heading', { level: 2, name: area })).toBeVisible();
    }
  });

  test('Given ein Besucher, When er die Lizenzhinweise öffnet, Then sieht er die CC-BY-Zuschreibung des SRD', async ({
    page,
  }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Lizenzhinweise' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Lizenzhinweise' })).toBeVisible();
    await expect(page.getByText('Systemreferenzdokument 5.1', { exact: false }).first()).toBeVisible();
  });
});
