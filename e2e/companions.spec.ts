import { expect, type Locator, type Page, test } from '@playwright/test';
import { aUser, createHighElfWizard, registerViaPage } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function list(page: Page): Locator {
  return page.getByRole('list', { name: 'Gefährten' });
}

async function addFavorite(page: Page, name: string): Promise<void> {
  await page.getByRole('button', { name: 'Wesen hinzufügen' }).click();
  const dialog = page.getByRole('dialog', { name: 'Wesen wählen' });
  await dialog.getByLabel('Wesen suchen').fill(name);
  const favorite = dialog.getByRole('button', { name: `${name} als Favorit`, exact: true });
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await dialog.getByRole('button', { name: 'Fertig' }).click();
  await expect(dialog).toBeHidden();
}

/** Der Wolf (SRD 5.1) hat 11 TP. */
test.describe('Gefährten', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Arwen'));
    await createHighElfWizard(page, 'Elaria');
    await page
      .getByRole('navigation', { name: 'Bereiche des Bogens' })
      .getByRole('link', { name: 'Gefährten' })
      .click();
    await addFavorite(page, 'Wolf');
  });

  test('Given ein Favorit, When er gerufen wird und Schaden und temporäre TP bekommt, Then zeigt der rechte Bereich beides', async ({
    page,
  }) => {
    await page.getByRole('button', { name: 'Rufen' }).click();
    await card(page).getByRole('button', { name: 'Wolf öffnen' }).click();
    const quickView = page.getByRole('dialog');
    const detail = page.getByRole('main').getByRole('region', { name: 'Wolf' });

    await quickView.getByLabel('Betrag').fill('4');
    await quickView.getByRole('button', { name: 'Schaden', exact: true }).click();
    await expect(detail).toContainText('7 / 11');
    await quickView.getByLabel('Betrag').fill('3');
    await quickView.getByRole('button', { name: 'Temporäre TP', exact: true }).click();

    await expect(detail).toContainText('7 / 11');
    await expect(detail).toContainText('+3');
  });

  test('Given zwei gerufene Wölfe, When sie weggeschickt werden, Then fehlen sie auf der Karte und der Favorit bleibt', async ({
    page,
  }) => {
    await page.getByLabel('Anzahl').fill('2');
    await page.getByRole('button', { name: 'Rufen' }).click();
    await expect(card(page).getByRole('button', { name: '2 × Wolf öffnen' })).toBeVisible();

    await page.getByRole('button', { name: 'Wegschicken' }).click();

    await expect(card(page).getByRole('group', { name: 'Gefährten' })).toBeHidden();
    await expect(list(page)).toContainText('Wolf');
    await expect(page.getByRole('button', { name: 'Rufen' })).toBeVisible();
  });

  test('Given ein Favorit, When er entfernt wird, Then ist die Liste leer', async ({ page }) => {
    await page.getByRole('button', { name: 'Entfernen' }).click();

    await expect(page.getByText('Noch keine Favoriten.')).toBeVisible();
  });
});
