import { expect, type Locator, type Page, test } from '@playwright/test';
import { aUser, createHighElfWizard, registerViaPage } from './support';

async function openSpells(page: Page): Promise<void> {
  await page
    .getByRole('navigation', { name: 'Bereiche des Bogens' })
    .getByRole('link', { name: 'Zauber', exact: true })
    .click();
  await expect(page).toHaveURL(/reiter=zauber/);
}

/** Schreibt Zauber über den Dialog „Zauberbuch“ ins Buch des Magiers. */
async function writeIntoSpellbook(page: Page, spells: readonly { name: string; grade: string }[]): Promise<void> {
  await page.getByRole('button', { name: 'Zauberbuch' }).click();
  const dialog = page.getByRole('dialog', { name: 'Zauberbuch' });
  for (const spell of spells) {
    await dialog.getByRole('tab', { name: spell.grade }).click();
    await dialog.getByLabel('Zauberliste durchsuchen').fill(spell.name);
    const checkbox = dialog.getByRole('checkbox', { name: new RegExp(`^${spell.name}`) });
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }
  await dialog.getByRole('button', { name: 'Fertig' }).click();
}

function spellRow(page: Page, grade: string, name: string): Locator {
  return page
    .getByRole('region', { name: grade })
    .getByRole('listitem')
    .filter({ has: page.getByRole('button', { name: new RegExp(`^${name}`) }) });
}

function sidebar(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Zauberwirken und Ressourcen' });
}

test.describe('Zauber', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Ilse'));
    await createHighElfWizard(page, 'Elaria');
    await openSpells(page);
  });

  test('Given ein Zauber im Zauberbuch, When er vorbereitet und gewirkt wird, Then ist ein Platz des 1. Grades verbraucht', async ({
    page,
  }) => {
    await writeIntoSpellbook(page, [{ name: 'Magisches Geschoss', grade: '1. Grad' }]);
    const row = spellRow(page, '1. Grad', 'Magisches Geschoss');
    await row.getByRole('button', { name: 'Vorbereiten' }).click();
    await expect(row.getByRole('button', { name: 'Vorbereitet' })).toHaveAttribute('aria-pressed', 'true');

    await row.getByRole('button', { name: 'Wirken' }).click();
    await row.getByRole('button', { name: /^1\. Grad/ }).click();

    await expect(page.getByRole('region', { name: '1. Grad' }).getByText('Plätze 1 / 2')).toBeVisible();
    await row.getByRole('button', { name: /^Magisches Geschoss/ }).click();
    await expect(row.getByText('Zeitaufwand')).toBeVisible();
  });

  test('Given ein Ritual im Zauberbuch, When es als Ritual gewirkt wird, Then hält der Magier Konzentration, bis er sie beendet', async ({
    page,
  }) => {
    await writeIntoSpellbook(page, [{ name: 'Magie entdecken', grade: '1. Grad' }]);
    const row = spellRow(page, '1. Grad', 'Magie entdecken');

    await row.getByRole('button', { name: 'Wirken' }).click();
    await row.getByRole('button', { name: 'Als Ritual' }).click();

    await expect(sidebar(page).getByText('Magie entdecken')).toBeVisible();
    await expect(page.getByRole('region', { name: '1. Grad' }).getByText('Plätze 2 / 2')).toBeVisible();
    await sidebar(page).getByRole('button', { name: 'Konzentration beenden' }).click();
    await expect(sidebar(page).getByText('Magie entdecken')).toBeHidden();
  });

  test('Given Arkane Erholung, When sie abgehakt wird, Then lässt sie sich auch wieder zurückholen', async ({
    page,
  }) => {
    await sidebar(page).getByRole('button', { name: 'Arkane Erholung: 1 abhaken' }).click();

    await expect(sidebar(page).getByRole('button', { name: 'Arkane Erholung: 1 zurückholen' })).toBeVisible();
    // Die Punkte springen sofort um; neu geladen wird erst, wenn der Server gespeichert hat.
    await expect(sidebar(page).locator('[aria-busy="true"]')).toHaveCount(0);
    await page.reload();
    await sidebar(page).getByRole('button', { name: 'Arkane Erholung: 1 zurückholen' }).click();
    await expect(sidebar(page).getByRole('button', { name: 'Arkane Erholung: 1 abhaken' })).toBeVisible();
  });
});
