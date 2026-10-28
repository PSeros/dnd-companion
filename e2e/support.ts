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

export async function createCampaign(page: Page, campaign: { name: string; edition: '2014' | '2024' }): Promise<void> {
  await page.goto('/campaigns/new');
  await page.getByLabel('Name').fill(campaign.name);
  await page.getByText(`5e · ${campaign.edition}`).click();
  await page.getByRole('button', { name: 'Abenteuer anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: campaign.name })).toBeVisible();
}
