import { expect, test } from '@playwright/test';
import { aUser, register, registerViaPage } from './support';

test.describe('Konto', () => {
  test('Given ein neuer Besucher, When er sich registriert, Then landet er angemeldet bei seinen Abenteuern', async ({
    page,
  }, testInfo) => {
    const ana = aUser(testInfo, 'Ana');

    await registerViaPage(page, ana);

    await expect(page.getByRole('heading', { level: 1, name: 'Meine Abenteuer' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Benutzermenü' })).toContainText('Ana');
  });

  test('Given eine vergebene E-Mail, When sich jemand damit registriert, Then sieht er eine verständliche Meldung', async ({
    page,
  }, testInfo) => {
    const ana = aUser(testInfo, 'Ana');
    await registerViaPage(page, ana);
    await page.context().clearCookies();

    await page.goto('/register');
    await register(page, ana);

    await expect(
      page.getByRole('alert').filter({ hasText: 'Diese E-Mail-Adresse ist bereits registriert.' }),
    ).toBeVisible();
    await expect(page.getByLabel('E-Mail')).toHaveValue(ana.email);
  });

  test('Given ein Konto, When das Passwort falsch ist, Then wird die Anmeldung abgelehnt', async ({
    page,
  }, testInfo) => {
    const ana = aUser(testInfo, 'Ana');
    await registerViaPage(page, ana);
    await page.context().clearCookies();

    await page.goto('/login');
    await page.getByLabel('E-Mail').fill(ana.email);
    await page.getByLabel('Passwort').fill('falsches-passwort');
    await page.getByRole('button', { name: 'Anmelden' }).click();

    await expect(page.getByRole('alert').filter({ hasText: 'E-Mail oder Passwort ist falsch.' })).toBeVisible();
  });

  test('Given ein Gast, When er eine geschützte Seite öffnet, Then wird er nach dem Login dorthin zurückgeleitet', async ({
    page,
  }, testInfo) => {
    const ana = aUser(testInfo, 'Ana');
    await registerViaPage(page, ana);
    await page.context().clearCookies();

    await page.goto('/campaigns/new');
    await expect(page).toHaveURL(/\/login\?next=%2Fcampaigns%2Fnew$/);
    await page.getByLabel('E-Mail').fill(ana.email);
    await page.getByLabel('Passwort').fill(ana.password);
    await page.getByRole('button', { name: 'Anmelden' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Neues Abenteuer' })).toBeVisible();
  });
});
