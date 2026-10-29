import { expect, type Page, test } from '@playwright/test';
import { OPEN_SERVER } from './servers';
import { aUser, createCampaign, register, signInViaPage, type TestUser } from './support';

/**
 * Läuft gegen den Server mit Einladungspflicht; Konten für die Spielleitung entstehen auf dem offenen Server. Cookies
 * auf localhost gelten für jeden Port, deshalb meldet sich der Browser danach ausdrücklich ab.
 */
async function existingAccount(page: Page, user: TestUser): Promise<void> {
  await page.goto(`${OPEN_SERVER}/register`);
  await register(page, user);
  await expect(page).toHaveURL(/\/campaigns$/);
  await page.context().clearCookies();
}

test.describe('Registrierung nur per Einladung', () => {
  test('Given es gibt schon Konten, When jemand ohne Einladungslink kommt, Then sieht er einen Hinweis statt des Formulars', async ({
    browser,
  }, testInfo) => {
    await existingAccount(await (await browser.newContext()).newPage(), aUser(testInfo, 'Sina'));
    const visitor = await (await browser.newContext()).newPage();

    await visitor.goto('/register');

    await expect(visitor.getByText('Neue Konten gibt es nur über einen Einladungslink.')).toBeVisible();
    await expect(visitor.getByRole('button', { name: 'Konto erstellen' })).toHaveCount(0);
  });

  test('Given ein Einladungslink, When sich jemand darüber registriert, Then tritt er dem Abenteuer bei', async ({
    browser,
  }, testInfo) => {
    const gmPage = await (await browser.newContext()).newPage();
    const playerPage = await (await browser.newContext()).newPage();
    const gm = aUser(testInfo, 'Sina');
    await existingAccount(gmPage, gm);
    await signInViaPage(gmPage, gm);
    await createCampaign(gmPage, { name: 'Fluch des Strahd', edition: '2014' });
    await gmPage.getByRole('link', { name: 'Mitglieder' }).click();
    await gmPage.getByRole('button', { name: 'Link erstellen' }).click();
    const inviteUrl = await gmPage.getByRole('textbox', { name: 'Einladungslink' }).inputValue();

    await playerPage.goto(inviteUrl);
    await playerPage.getByRole('link', { name: 'Registrieren' }).last().click();
    await register(playerPage, aUser(testInfo, 'Paul'));
    await playerPage.getByRole('button', { name: 'Beitreten' }).click();

    await expect(playerPage.getByRole('heading', { level: 1, name: 'Fluch des Strahd' })).toBeVisible();
  });

  test('Given die Registrierungs-Schnittstelle von Better-Auth, When sie direkt aufgerufen wird, Then gibt es sie nicht', async ({
    request,
  }, testInfo) => {
    const intruder = aUser(testInfo, 'Ines');

    const response = await request.post('/api/auth/sign-up/email', {
      data: { name: intruder.name, email: intruder.email, password: intruder.password },
    });

    expect(response.status()).toBe(404);
  });
});
