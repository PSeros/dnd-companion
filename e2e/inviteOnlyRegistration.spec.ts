import { type Browser, expect, type Page, test } from '@playwright/test';
import { makeOldestAccount } from './database';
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

test.describe('Verwaltung', () => {
  // Es gibt nur einen Admin: Parallel liefen die Tests einander das älteste Konto ab.
  test.describe.configure({ mode: 'serial' });

  async function signedInAdmin(browser: Browser, user: TestUser): Promise<Page> {
    const page = await (await browser.newContext()).newPage();
    await existingAccount(page, user);
    await makeOldestAccount(user);
    await signInViaPage(page, user);
    return page;
  }

  /** Die Standardwerte des Formulars: sieben Tage, eine Person. Neue Links stehen oben. */
  async function createRegistrationLink(admin: Page): Promise<string> {
    await admin.goto('/admin');
    const rows = admin.getByTestId('invite-row');
    const before = await rows.count();
    await admin.getByRole('button', { name: 'Link erstellen' }).click();
    await expect(rows).toHaveCount(before + 1);
    return rows.first().getByRole('textbox', { name: 'Einladungslink' }).inputValue();
  }

  /** Ein Link je Konto; ohne Anmeldung, damit sich das Konto danach selbst anmelden muss. */
  async function createPasswordResetLink(admin: Page, user: TestUser): Promise<string> {
    await admin.goto('/admin/accounts');
    const row = admin.getByTestId('account-row').filter({ hasText: user.email });
    await row.getByRole('button', { name: 'Passwort-Link' }).click();
    return row.getByRole('textbox', { name: 'Passwort-Link' }).inputValue();
  }

  async function chooseNewPassword(page: Page, link: string, password: string): Promise<void> {
    await page.goto(link);
    await page.getByLabel('Neues Passwort').fill(password);
    await page.getByRole('button', { name: 'Passwort speichern' }).click();
  }

  test('Given der Admin, When er sein Menü öffnet, Then führt es zur Verwaltung mit den Konten', async ({
    browser,
  }, testInfo) => {
    const user = aUser(testInfo, 'Sina');
    const admin = await signedInAdmin(browser, user);

    await admin.getByRole('button', { name: 'Benutzermenü' }).click();
    await admin.getByRole('menuitem', { name: 'Verwaltung' }).click();
    await admin.getByRole('link', { name: 'Konten' }).click();

    const row = admin.getByTestId('account-row').first();
    await expect(row).toContainText(user.email);
    await expect(row).toContainText('Admin');
  });

  test('Given ein Mitspieler, When er die Verwaltung aufruft, Then gibt es sie für ihn nicht', async ({
    browser,
  }, testInfo) => {
    await signedInAdmin(browser, aUser(testInfo, 'Sina'));
    const player = await (await browser.newContext()).newPage();
    const user = aUser(testInfo, 'Paul');
    await existingAccount(player, user);
    await signInViaPage(player, user);

    const response = await player.goto('/admin');

    expect(response?.status()).toBe(404);
    await player.getByRole('button', { name: 'Benutzermenü' }).click();
    await expect(player.getByRole('menuitem', { name: 'Verwaltung' })).toHaveCount(0);
  });

  test('Given ein Link für eine Person, When sich jemand darüber registriert, Then ist er danach aufgebraucht', async ({
    browser,
  }, testInfo) => {
    const admin = await signedInAdmin(browser, aUser(testInfo, 'Sina'));
    const link = await createRegistrationLink(admin);
    const newcomer = await (await browser.newContext()).newPage();

    await newcomer.goto(link);
    await register(newcomer, aUser(testInfo, 'Paul'));

    await expect(newcomer).toHaveURL(/\/campaigns$/);
    const stranger = await (await browser.newContext()).newPage();
    await stranger.goto(link);
    await expect(stranger.getByText('Dieser Einladungslink ist abgelaufen')).toBeVisible();
    await expect(stranger.getByRole('button', { name: 'Konto erstellen' })).toHaveCount(0);
  });

  test('Given eine vergebene E-Mail, When sich jemand über den Link registriert, Then bleibt die Nutzung erhalten', async ({
    browser,
  }, testInfo) => {
    const user = aUser(testInfo, 'Sina');
    const admin = await signedInAdmin(browser, user);
    const link = await createRegistrationLink(admin);
    const newcomer = await (await browser.newContext()).newPage();

    await newcomer.goto(link);
    await register(newcomer, { ...aUser(testInfo, 'Paul'), email: user.email });

    await expect(newcomer.getByText('Diese E-Mail-Adresse ist bereits registriert.')).toBeVisible();
    await newcomer.reload();
    await expect(newcomer.getByRole('button', { name: 'Konto erstellen' })).toBeVisible();
  });

  test('Given ein widerrufener Link, When sich jemand darüber registrieren will, Then geht das nicht', async ({
    browser,
  }, testInfo) => {
    const admin = await signedInAdmin(browser, aUser(testInfo, 'Sina'));
    const link = await createRegistrationLink(admin);

    await admin.getByTestId('invite-row').first().getByRole('button', { name: 'Widerrufen' }).click();
    await expect(admin.locator(`input[value="${link}"]`)).toHaveCount(0);
    const stranger = await (await browser.newContext()).newPage();
    await stranger.goto(link);

    await expect(stranger.getByText('Dieser Einladungslink ist abgelaufen')).toBeVisible();
  });

  test('Given ein vergessenes Passwort, When das Konto über den Passwort-Link ein neues wählt, Then gilt nur noch das neue', async ({
    browser,
  }, testInfo) => {
    const admin = await signedInAdmin(browser, aUser(testInfo, 'Sina'));
    const forgetful = await (await browser.newContext()).newPage();
    const user = aUser(testInfo, 'Paul');
    await existingAccount(forgetful, user);
    const link = await createPasswordResetLink(admin, user);

    await chooseNewPassword(forgetful, link, 'endlich-gemerkt');

    await expect(forgetful).toHaveURL(/\/campaigns$/);
    await forgetful.context().clearCookies();
    await signInViaPage(forgetful, { ...user, password: 'endlich-gemerkt' });
    await forgetful.context().clearCookies();
    await forgetful.goto('/login');
    await forgetful.getByLabel('E-Mail').fill(user.email);
    await forgetful.getByLabel('Passwort').fill(user.password);
    await forgetful.getByRole('button', { name: 'Anmelden' }).click();
    await expect(forgetful.getByText('E-Mail oder Passwort ist falsch.')).toBeVisible();
  });

  test('Given ein benutzter Passwort-Link, When ihn jemand noch einmal öffnet, Then lässt sich kein Passwort setzen', async ({
    browser,
  }, testInfo) => {
    const admin = await signedInAdmin(browser, aUser(testInfo, 'Sina'));
    const forgetful = await (await browser.newContext()).newPage();
    const user = aUser(testInfo, 'Paul');
    await existingAccount(forgetful, user);
    const link = await createPasswordResetLink(admin, user);
    await chooseNewPassword(forgetful, link, 'endlich-gemerkt');
    await expect(forgetful).toHaveURL(/\/campaigns$/);

    const stranger = await (await browser.newContext()).newPage();
    await stranger.goto(link);

    await expect(stranger.getByText('Dieser Link ist abgelaufen oder wurde schon benutzt.')).toBeVisible();
    await expect(stranger.getByRole('button', { name: 'Passwort speichern' })).toHaveCount(0);
  });
});
