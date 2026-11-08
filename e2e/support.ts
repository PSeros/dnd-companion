import { expect, type Page, type TestInfo } from '@playwright/test';

export interface TestUser {
  readonly name: string;
  readonly email: string;
  readonly password: string;
}

/** Eindeutige Benutzer pro Testlauf und Projekt (Desktop/Mobil laufen parallel gegen dieselbe Datenbank). */
export function aUser(testInfo: TestInfo, name: string): TestUser {
  const unique = `${testInfo.project.name}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return { name, email: `${name.toLowerCase()}-${unique}@example.test`, password: 'geheim-und-lang' };
}

export async function register(page: Page, user: TestUser): Promise<void> {
  await page.getByLabel('Anzeigename').fill(user.name);
  await page.getByLabel('E-Mail').fill(user.email);
  await page.getByLabel('Passwort').fill(user.password);
  await page.getByRole('button', { name: 'Konto erstellen' }).click();
}

export async function registerViaPage(page: Page, user: TestUser): Promise<void> {
  await page.goto('/register');
  await register(page, user);
  await expect(page).toHaveURL(/\/campaigns$/);
}

export async function signInViaPage(page: Page, user: TestUser): Promise<void> {
  await page.goto('/login');
  await page.getByLabel('E-Mail').fill(user.email);
  await page.getByLabel('Passwort').fill(user.password);
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await expect(page).toHaveURL(/\/campaigns$/);
}

export async function createCampaign(page: Page, campaign: { name: string; edition: '2014' | '2024' }): Promise<void> {
  await page.goto('/campaigns/new');
  await page.getByLabel('Name').fill(campaign.name);
  await page.getByText(`5e · ${campaign.edition}`).click();
  await page.getByRole('button', { name: 'Abenteuer anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: campaign.name })).toBeVisible();
}

/** Zaubertricks und Zauber des 1. Grades für den Schritt „Zauber“ des Wizards */
export interface StartingSpells {
  readonly cantrips: readonly string[];
  readonly firstGrade: readonly string[];
}

/** Drei Zaubertricks und sechs Zauber fürs Zauberbuch – ohne die, die andere Tests später lernen */
export const WIZARD_STARTING_SPELLS: StartingSpells = {
  cantrips: ['Feuerpfeil', 'Licht', 'Magierhand'],
  firstGrade: ['Brennende Hände', 'Donnerwoge', 'Federfall', 'Magierrüstung', 'Schild', 'Schlaf'],
};

export const WARLOCK_STARTING_SPELLS: StartingSpells = {
  cantrips: ['Kalte Hand', 'Magierhand'],
  firstGrade: ['Person bezaubern', 'Sprachen verstehen'],
};

/** Wählt im Schritt „Zauber“ des Wizards die genannten Zauber. */
export async function learnStartingSpells(page: Page, spells: StartingSpells): Promise<void> {
  const learn = async (grade: string, names: readonly string[]) => {
    await page.getByRole('tab', { name: grade }).click();
    for (const name of names) {
      await page.getByRole('button', { name: `${name} lernen`, exact: true }).click();
    }
  };
  await learn('Zaubertricks', spells.cantrips);
  await learn('1. Grad', spells.firstGrade);
}

/** Baut über den Wizard einen Hochelf-Magier nach 2014 und landet auf seinem Bogen. */
export async function createHighElfWizard(page: Page, name: string): Promise<void> {
  const next = (step: string) => page.getByRole('button', { name: `Weiter: ${step}` }).click();
  await page.goto('/characters/new');
  await next('Volk/Spezies');
  await page.getByRole('button', { name: /^Elf/ }).click();
  await page.getByRole('button', { name: /^Hochelf/ }).click();
  await next('Klasse');
  await page.getByRole('button', { name: /^Magier/ }).click();
  await next('Hintergrund');
  await page.getByRole('button', { name: /^Tempeldiener/ }).click();
  await next('Attribute');
  await page.getByRole('button', { name: 'Standardreihe' }).click();
  await next('Übungen');
  await page.getByRole('checkbox', { name: 'Arkane Kunde' }).click();
  await page.getByRole('checkbox', { name: 'Geschichte' }).click();
  await next('Zauber');
  await learnStartingSpells(page, WIZARD_STARTING_SPELLS);
  await next('Abschluss');
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Charakter anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}

/** Bearbeiten, Bild ändern und Löschen liegen im Reiter Einstellungen. */
export async function openCharacterSettings(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await expect(page).toHaveURL(/reiter=einstellungen/);
}

export async function editCharacter(page: Page): Promise<void> {
  await openCharacterSettings(page);
  await page.getByRole('link', { name: 'Bearbeiten' }).click();
}
