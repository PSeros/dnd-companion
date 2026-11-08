import { expect, type Locator, type Page, test } from '@playwright/test';
import { aUser, createHighElfWizard, registerViaPage } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

async function changeHitPoints(page: Page, change: { amount: number; action: string }): Promise<void> {
  await card(page).getByLabel('Betrag').fill(String(change.amount));
  await card(page).getByRole('button', { name: change.action, exact: true }).click();
}

function hitPoints(page: Page): Locator {
  return card(page).getByRole('progressbar', { name: 'Trefferpunkte' });
}

/** Ein Magier der 1. Stufe: 7 TP, ein W6-Trefferwürfel, KON +1 */
test.describe('Trefferpunkte und Rasten', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Tamsin'));
    await createHighElfWizard(page, 'Elaria');
  });

  test('Given 7 TP, When Schaden, Heilung und temporäre TP eingetragen werden, Then zeigt die Karte das Ergebnis', async ({
    page,
  }) => {
    await changeHitPoints(page, { amount: 5, action: 'Schaden' });
    await expect(hitPoints(page)).toHaveAttribute('aria-valuenow', '2');

    await changeHitPoints(page, { amount: 3, action: 'Heilen' });
    await expect(hitPoints(page)).toHaveAttribute('aria-valuenow', '5');

    await changeHitPoints(page, { amount: 4, action: 'Temporäre TP' });
    await expect(card(page).getByText('+4')).toBeVisible();
  });

  test('Given 0 TP, When eine 14 als Todesrettungswurf eingetragen und dann geheilt wird, Then zählt erst ein Erfolg und danach steht der Charakter wieder', async ({
    page,
  }) => {
    await changeHitPoints(page, { amount: 7, action: 'Schaden' });
    const saves = card(page).getByRole('region', { name: 'Todesrettungswürfe' });
    await expect(card(page).getByRole('button', { name: 'Bewusstlos öffnen' })).toBeVisible();

    await saves.getByLabel('W20-Ergebnis').fill('14');
    await saves.getByRole('button', { name: 'Eintragen' }).click();
    await expect(saves.getByRole('button', { name: 'Erfolg entfernen' })).toHaveCount(1);

    await changeHitPoints(page, { amount: 3, action: 'Heilen' });
    await expect(saves).toBeHidden();
    await expect(hitPoints(page)).toHaveAttribute('aria-valuenow', '3');
  });

  test('Given 2 TP, When bei der kurzen Rast eine 4 auf dem W6 eingetippt wird, Then heilt sie 5', async ({ page }) => {
    await changeHitPoints(page, { amount: 5, action: 'Schaden' });
    await card(page).getByRole('button', { name: 'Rasten' }).click();
    const dialog = page.getByRole('dialog', { name: 'Rasten' });

    await dialog.getByRole('button', { name: 'W6 ausgeben' }).click();
    await dialog.getByLabel('Wurf 1 (W6)').fill('4');
    await expect(dialog.getByText('+5 TP')).toBeVisible();
    await dialog.getByRole('button', { name: 'Kurze Rast beenden' }).click();

    await expect(dialog).toBeHidden();
    await expect(hitPoints(page)).toHaveAttribute('aria-valuenow', '7');
    await expect(card(page).getByText('0 / 1 W6')).toBeVisible();
  });

  test('Given Schaden, When lange gerastet wird, Then sind alle TP wieder da', async ({ page }) => {
    await changeHitPoints(page, { amount: 6, action: 'Schaden' });
    await card(page).getByRole('button', { name: 'Rasten' }).click();
    const dialog = page.getByRole('dialog', { name: 'Rasten' });

    await dialog.getByRole('radio', { name: 'Lange Rast' }).click();
    await expect(dialog.getByRole('region', { name: 'Lädt auf' })).toContainText('Trefferpunkte');
    await dialog.getByRole('button', { name: 'Lange Rast beenden' }).click();

    await expect(dialog).toBeHidden();
    await expect(hitPoints(page)).toHaveAttribute('aria-valuenow', '7');
  });

  test('Given Konzentration auf Magie entdecken, When Schaden kommt und der Wurf misslingt, Then endet die Konzentration', async ({
    page,
  }) => {
    await page
      .getByRole('navigation', { name: 'Bereiche des Bogens' })
      .getByRole('link', { name: 'Zauber', exact: true })
      .click();
    await page.getByRole('button', { name: 'Zauberbuch' }).click();
    const spellbook = page.getByRole('dialog', { name: 'Zauberbuch' });
    await spellbook.getByRole('tab', { name: '1. Grad' }).click();
    await spellbook.getByLabel('Zauberliste durchsuchen').fill('Magie entdecken');
    await spellbook.getByRole('checkbox', { name: /^Magie entdecken/ }).check();
    await spellbook.getByRole('button', { name: 'Fertig' }).click();
    const row = page
      .getByRole('region', { name: '1. Grad' })
      .getByRole('listitem')
      .filter({ has: page.getByRole('button', { name: /^Magie entdecken/ }) });
    await row.getByRole('button', { name: 'Wirken' }).click();
    await row.getByRole('button', { name: 'Als Ritual' }).click();
    await expect(card(page).getByText('Konzentration: Magie entdecken')).toBeVisible();

    await changeHitPoints(page, { amount: 2, action: 'Schaden' });
    const check = card(page).getByRole('dialog', { name: 'Magie entdecken halten?' });
    await expect(check.getByText('KON-Rettungswurf SG 10')).toBeVisible();
    await check.getByLabel('Ergebnis').fill('7');
    await check.getByLabel('Ergebnis').press('Enter');

    await expect(check).toBeHidden();
    await expect(card(page).getByText('Konzentration: Magie entdecken')).toBeHidden();
  });
});
