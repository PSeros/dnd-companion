import { expect, type Locator, type Page, test } from '@playwright/test';
import { addSpellMissingFromCompendium, storeLegacyContentIds } from './database';
import { aUser, createHighElfWizard, registerViaPage, type TestUser } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

async function openSpells(page: Page): Promise<void> {
  await page
    .getByRole('navigation', { name: 'Bereiche des Bogens' })
    .getByRole('link', { name: 'Zauber', exact: true })
    .click();
}

test.describe('Gespeicherte Verweise ins Kompendium', () => {
  let user: TestUser;

  test.beforeEach(async ({ page }, testInfo) => {
    user = aUser(testInfo, 'Vera');
    await registerViaPage(page, user);
    await createHighElfWizard(page, 'Elaria');
  });

  test('Given einen Charakter mit Kennungen alter Form, When sein Bogen geöffnet und er gespeichert wird, Then stehen Zauber mit Regeltext da und das Speichern gelingt', async ({
    page,
  }) => {
    await storeLegacyContentIds(user);
    await page.reload();

    await openSpells(page);
    await page.getByRole('button', { name: /^Feuerpfeil/ }).click();
    await expect(page.getByText('Zeitaufwand')).toBeVisible();
    await card(page).getByRole('link', { name: 'Bearbeiten' }).click();
    await page
      .getByRole('navigation', { name: 'Schritte' })
      .getByRole('button', { name: /Abschluss/ })
      .click();
    await page.getByRole('button', { name: 'Änderungen speichern' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Elaria' })).toBeVisible();
    await expect(card(page).getByText('Hochelf · Magier 1')).toBeVisible();
  });

  test('Given einen Zauber, den es im Kompendium nicht mehr gibt, When er im Zauberbuch abgewählt wird, Then ist er weg', async ({
    page,
  }) => {
    await addSpellMissingFromCompendium(user, { name: 'Verlorener Zauber', className: 'Magier' });
    await page.reload();
    await openSpells(page);

    await page.getByRole('button', { name: 'Zauberbuch' }).click();
    const dialog = page.getByRole('dialog', { name: 'Zauberbuch' });
    await dialog.getByRole('tab', { name: '1. Grad' }).click();
    const checkbox = dialog.getByRole('checkbox', { name: /^Verlorener Zauber/ });
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
    await dialog.getByRole('button', { name: 'Fertig' }).click();

    await expect(page.getByRole('button', { name: /^Verlorener Zauber/ })).toHaveCount(0);
  });
});
