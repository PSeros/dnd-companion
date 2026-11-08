import { expect, type Page, test } from '@playwright/test';
import { aUser, learnStartingSpells, openCharacterSettings, registerViaPage, WIZARD_STARTING_SPELLS } from './support';

async function next(page: Page, step: string) {
  await page.getByRole('button', { name: `Weiter: ${step}` }).click();
}

test.describe('Charaktere', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
  });

  test('Given der Wizard, When ein Hochelf-Magier mit Standardreihe und Zaubern gebaut wird, Then steht er mit 7 TP und seinen Zaubern da', async ({
    page,
  }) => {
    await page.goto('/characters');
    await page.getByRole('link', { name: 'Neuer Charakter' }).click();

    await next(page, 'Volk/Spezies');
    await page.getByRole('button', { name: /^Elf/ }).click();
    await page.getByRole('button', { name: /^Hochelf/ }).click();
    await next(page, 'Klasse');
    await page.getByRole('button', { name: /^Magier/ }).click();
    await next(page, 'Hintergrund');
    await page.getByRole('button', { name: /^Tempeldiener/ }).click();
    await next(page, 'Attribute');
    await page.getByRole('button', { name: 'Standardreihe' }).click();
    await next(page, 'Übungen');
    await page.getByRole('checkbox', { name: 'Arkane Kunde' }).click();
    await page.getByRole('checkbox', { name: 'Geschichte' }).click();
    await next(page, 'Zauber');
    await learnStartingSpells(page, WIZARD_STARTING_SPELLS);
    await expect(page.getByText('6 / 6 neu')).toBeVisible();
    await next(page, 'Abschluss');
    await page.getByLabel('Name', { exact: true }).fill('Elaria');
    await expect(page.getByText('Alles bereit')).toBeVisible();
    await page.getByRole('button', { name: 'Charakter anlegen' }).click();

    await expect(page).toHaveURL(/\/characters\/[0-9a-f-]{36}$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Elaria' })).toBeVisible();
    await expect(page.getByText('Hochelf · Magier 1')).toBeVisible();
    await expect(page.getByText('7 / 7')).toBeVisible();
    await page
      .getByRole('navigation', { name: 'Bereiche des Bogens' })
      .getByRole('link', { name: 'Zauber', exact: true })
      .click();
    await expect(page.getByRole('button', { name: /^Feuerpfeil/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Schlaf/ })).toBeVisible();
    await page.getByRole('link', { name: 'Zurück zu meinen Charakteren' }).click();
    await expect(page.getByRole('link', { name: /Elaria/ })).toBeVisible();
  });

  test('Given die Regeln von 2024, When ein eigenes Volk im freien Modus gewählt wird, Then entsteht der Charakter damit und lässt sich löschen', async ({
    page,
  }) => {
    await page.goto('/characters/new');

    await page.getByRole('button', { name: /^5e · 2024/ }).click();
    await next(page, 'Volk/Spezies');
    await page.getByRole('button', { name: /^Eigenes Volk/ }).click();
    await page.getByLabel('Name des Volkes').fill('Fee');
    await next(page, 'Klasse');
    await page.getByRole('button', { name: /^Kämpfer/ }).click();
    await page.getByRole('checkbox', { name: 'Verteidigung' }).click();
    await next(page, 'Hintergrund');
    await page.getByRole('button', { name: /^Soldat/ }).click();
    await page.getByRole('button', { name: 'dreimal +1' }).click();
    await next(page, 'Attribute');
    await next(page, 'Übungen');
    await page.getByRole('checkbox', { name: 'Akrobatik' }).click();
    await page.getByRole('checkbox', { name: 'Wahrnehmung' }).click();
    await next(page, 'Abschluss');
    await page.getByLabel('Name', { exact: true }).fill('Ivy');
    await page.getByRole('button', { name: 'Charakter anlegen' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Ivy' })).toBeVisible();
    await expect(page.getByText('Fee · Kämpfer 1')).toBeVisible();
    await openCharacterSettings(page);
    await page.getByRole('button', { name: 'Löschen' }).click();
    await page.getByRole('button', { name: 'Wirklich löschen' }).click();
    await expect(page).toHaveURL(/\/characters$/);
    await expect(page.getByText('Noch keine Charaktere')).toBeVisible();
  });

  test('Given ein unvollständiger Aufbau, When der Abschluss geöffnet wird, Then führt ein offener Punkt zum passenden Schritt', async ({
    page,
  }) => {
    await page.goto('/characters/new');

    await page.getByRole('button', { name: /Abschluss/ }).click();
    await expect(page.getByRole('button', { name: 'Charakter anlegen' })).toBeDisabled();
    await page.getByRole('button', { name: 'Zu „Klasse“' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Wähle eine Klasse' })).toBeVisible();
  });

  test('Given ein Hochelf, When die Erhöhungen nach der optionalen Regel frei verteilt werden, Then liegt die +2 auf Intelligenz', async ({
    page,
  }) => {
    await page.goto('/characters/new');

    await next(page, 'Volk/Spezies');
    await page.getByRole('button', { name: /^Elf/ }).click();
    await page.getByRole('button', { name: /^Hochelf/ }).click();
    await page.getByRole('checkbox', { name: /Erhöhungen frei verteilen/ }).check();
    await page.getByRole('combobox', { name: 'Attribut für +2' }).click();
    await page.getByRole('option', { name: 'Intelligenz' }).click();
    await page
      .getByRole('button', { name: /Attribute/ })
      .first()
      .click();

    await expect(page.getByRole('row', { name: /^Intelligenz/ })).toContainText('+2');
    await expect(page.getByRole('row', { name: /^Geschicklichkeit/ })).toContainText('+1');
  });

  test('Given ein Kleriker nach 2014, When seine Domäne als Karte gewählt wird, Then steht sie im Abschluss – der Barbar wählt erst später', async ({
    page,
  }) => {
    await page.goto('/characters/new');
    await page
      .getByRole('button', { name: /Klasse/ })
      .first()
      .click();

    await page.getByRole('button', { name: /^Barbar/ }).click();
    await expect(page.getByText('Barbar wählt die Unterklasse auf Stufe 3')).toBeVisible();
    await page.getByRole('button', { name: /^Kleriker/ }).click();
    await page.getByRole('button', { name: 'Domäne des Lebens' }).click();
    await page
      .getByRole('button', { name: /Abschluss/ })
      .first()
      .click();

    await expect(page.getByText('Domäne des Lebens')).toBeVisible();
  });

  test('Given ein Magier ohne gewählte Zauber, When der Abschluss geöffnet wird, Then führt der offene Punkt zum Schritt Zauber', async ({
    page,
  }) => {
    await page.goto('/characters/new');
    const steps = page.getByRole('navigation', { name: 'Schritte' });
    await steps.getByRole('button', { name: /Klasse/ }).click();
    await page.getByRole('button', { name: /^Magier/ }).click();
    await steps.getByRole('button', { name: /Abschluss/ }).click();

    await page.getByRole('button', { name: 'Zu „Zauber“' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Wähle deine Zauber' })).toBeVisible();
  });
});
