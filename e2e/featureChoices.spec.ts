import { expect, type Locator, type Page, test } from '@playwright/test';
import {
  aUser,
  learnStartingSpells,
  registerViaPage,
  type StartingSpells,
  WARLOCK_STARTING_SPELLS,
  WIZARD_STARTING_SPELLS,
} from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function armorClassOnCard(page: Page): Locator {
  return card(page)
    .locator('dl > div', { has: page.getByText('Rüstungsklasse', { exact: true }) })
    .locator('dd');
}

/** Ein Hochelf aus dem SRD 5.1 mit Tempeldiener und Standardreihe; `chooseInClassStep` wählt, was die Klasse verlangt. */
async function createHighElf(
  page: Page,
  character: {
    readonly name: string;
    readonly className: string;
    readonly skills: readonly string[];
    readonly chooseInClassStep?: (page: Page) => Promise<void>;
    /** Nur Zauberwirker haben den Schritt „Zauber“. */
    readonly spells?: StartingSpells;
  },
): Promise<void> {
  const next = (step: string) => page.getByRole('button', { name: `Weiter: ${step}` }).click();
  await page.goto('/characters/new');
  await next('Volk/Spezies');
  await page.getByRole('button', { name: /^Elf/ }).click();
  await page.getByRole('button', { name: /^Hochelf/ }).click();
  await next('Klasse');
  await page.getByRole('button', { name: new RegExp(`^${character.className}`) }).click();
  await character.chooseInClassStep?.(page);
  await next('Hintergrund');
  await page.getByRole('button', { name: /^Tempeldiener/ }).click();
  await next('Attribute');
  await page.getByRole('button', { name: 'Standardreihe' }).click();
  await next('Übungen');
  for (const skill of character.skills) {
    await page.getByRole('checkbox', { name: skill, exact: true }).first().click();
  }
  if (character.spells !== undefined) {
    await next('Zauber');
    await learnStartingSpells(page, character.spells);
  }
  await next('Abschluss');
  await page.getByLabel('Name', { exact: true }).fill(character.name);
  await page.getByRole('button', { name: 'Charakter anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: character.name })).toBeVisible();
}

/** Hexenmeister 1 → 2: der Unhold, zwei Anrufungen und Höllischer Tadel; `checkOptions` prüft die Klassenoptionen. */
async function levelUpToWarlock2(page: Page, checkOptions?: (page: Page) => Promise<void>): Promise<void> {
  await card(page).getByRole('link', { name: 'Aufsteigen' }).click();
  await page.getByRole('button', { name: 'Weiter: Unterklasse' }).click();
  await page.getByRole('button', { name: /^Der Unhold/ }).click();
  await page.getByRole('button', { name: 'Weiter: Klassenoptionen' }).click();
  for (const name of ['Teufelssicht', 'Maske der vielen Gesichter']) {
    await page.getByRole('checkbox', { name }).click();
  }
  await checkOptions?.(page);
  await page.getByRole('button', { name: 'Weiter: Zauber' }).click();
  await page.getByRole('tab', { name: '1. Grad' }).click();
  await page.getByRole('button', { name: 'Höllischer Tadel lernen' }).click();
  await page
    .getByRole('complementary', { name: 'Vorher und nachher' })
    .getByRole('button', { name: 'Aufsteigen' })
    .click();
  await expect(card(page).getByText('Hochelf · Hexenmeister 2')).toBeVisible();
}

async function openTab(page: Page, name: string): Promise<void> {
  await page.getByRole('navigation', { name: 'Bereiche des Bogens' }).getByRole('link', { name, exact: true }).click();
}

test.describe('Merkmale mit Wahl und Wirkung', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Mira'));
  });

  test('Given einen Kämpfer mit Kampfstil Verteidigung, When er ein Kettenhemd anlegt, Then steigt die RK um 1 zusätzlich', async ({
    page,
  }) => {
    await createHighElf(page, {
      name: 'Brann',
      className: 'Kämpfer',
      skills: ['Athletik', 'Wahrnehmung'],
      chooseInClassStep: (wizard) => wizard.getByRole('checkbox', { name: 'Verteidigung' }).click(),
    });
    await expect(armorClassOnCard(page)).toHaveText('13');

    await openTab(page, 'Inventar');
    await page.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Gegenstand hinzufügen' });
    await dialog.getByLabel('In der Schatzkammer suchen').fill('Kettenhemd');
    await dialog
      .getByRole('button', { name: /^Kettenhemd/ })
      .first()
      .click();
    await dialog.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
    await expect(dialog.getByRole('status')).toHaveText('Hinzugefügt: Kettenhemd');
    await page.keyboard.press('Escape');

    await expect(armorClassOnCard(page)).toHaveText('16');
    await openTab(page, 'Merkmale');
    await expect(page.getByText('Gewählt: Verteidigung')).toBeVisible();
  });

  test('Given einen Hexenmeister der Stufe 1, When er aufsteigt, Then wählt er Unterklasse und zwei Anrufungen', async ({
    page,
  }) => {
    await createHighElf(page, {
      name: 'Vex',
      className: 'Hexenmeister',
      skills: ['Arkane Kunde', 'Geschichte'],
      spells: WARLOCK_STARTING_SPELLS,
    });

    await levelUpToWarlock2(page, (options) =>
      expect(options.getByRole('checkbox', { name: 'Tiersprache' })).toBeDisabled(),
    );

    await openTab(page, 'Merkmale');
    await expect(page.getByText('Gewählt: Teufelssicht, Maske der vielen Gesichter')).toBeAttached();
  });

  test('Given einen Hexenmeister der Stufe 2 mit zwei Anrufungen, When er bearbeitet wird, Then zählen die Anrufungen 2 / 2 und das Speichern gelingt', async ({
    page,
  }) => {
    await createHighElf(page, {
      name: 'Vex',
      className: 'Hexenmeister',
      skills: ['Arkane Kunde', 'Geschichte'],
      spells: WARLOCK_STARTING_SPELLS,
    });
    await levelUpToWarlock2(page);

    await card(page).getByRole('link', { name: 'Bearbeiten' }).click();
    const steps = page.getByRole('navigation', { name: 'Schritte' });
    await steps.getByRole('button', { name: /Klasse/ }).click();
    await expect(page.getByRole('region', { name: 'Schauerliche Anrufungen' })).toContainText('2 / 2');
    await steps.getByRole('button', { name: /Abschluss/ }).click();
    await page.getByLabel('Name', { exact: true }).fill('Vex Aschenherz');
    await page.getByRole('button', { name: 'Änderungen speichern' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Vex Aschenherz' })).toBeVisible();
  });

  test('Given eine eigene Anpassung RK +1, When sie hinzugefügt und wieder entfernt wird, Then folgt die RK', async ({
    page,
  }) => {
    await createHighElf(page, {
      name: 'Lys',
      className: 'Magier',
      skills: ['Arkane Kunde', 'Geschichte'],
      spells: WIZARD_STARTING_SPELLS,
    });
    await openTab(page, 'Merkmale');

    await page.getByLabel('Quelle').fill('Segen der Spielleitung');
    await page.getByRole('button', { name: 'Hinzufügen' }).click();
    await expect(armorClassOnCard(page)).toHaveText('14');
    await page.getByRole('button', { name: 'Segen der Spielleitung entfernen' }).click();

    await expect(armorClassOnCard(page)).toHaveText('13');
  });
});
