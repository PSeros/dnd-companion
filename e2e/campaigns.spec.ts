import { expect, test } from '@playwright/test';
import { aUser, createCampaign, register, registerViaPage } from './support';

test.describe('Abenteuer und Einladungen', () => {
  test('Given eine SL mit Abenteuer, When ein Spieler den Einladungslink nutzt, Then sind beide in der Gruppe', async ({
    browser,
  }, testInfo) => {
    const gmPage = await (await browser.newContext()).newPage();
    const playerPage = await (await browser.newContext()).newPage();
    const gm = aUser(testInfo, 'Sina');
    const player = aUser(testInfo, 'Paul');

    await registerViaPage(gmPage, gm);
    await createCampaign(gmPage, { name: 'Grabmal der Vernichtung', edition: '2024' });
    await expect(gmPage.getByText('5e · 2024')).toBeVisible();

    await gmPage.getByRole('link', { name: 'Mitglieder' }).click();
    await gmPage.getByRole('button', { name: 'Link erstellen' }).click();
    const inviteUrl = await gmPage.getByRole('textbox', { name: 'Einladungslink' }).inputValue();

    await playerPage.goto(inviteUrl);
    await expect(playerPage.getByText('Du wurdest zum Abenteuer „Grabmal der Vernichtung“ eingeladen.')).toBeVisible();
    await playerPage.getByRole('link', { name: 'Registrieren' }).last().click();
    await register(playerPage, player);
    await playerPage.getByRole('button', { name: 'Beitreten' }).click();

    await expect(playerPage.getByRole('heading', { level: 1, name: 'Grabmal der Vernichtung' })).toBeVisible();
    await expect(playerPage.getByText('Spieler:in').first()).toBeVisible();

    await gmPage.reload();
    const memberRows = gmPage.getByTestId('member-row');
    await expect(memberRows).toHaveCount(2);
    await expect(memberRows.filter({ hasText: 'Paul' })).toBeVisible();
    await expect(gmPage.getByTestId('invite-row')).toContainText('aufgebraucht');
  });

  test('Given ein Spieler, When er die Mitgliederseite öffnet, Then sieht er keine Einladungen und kann das Abenteuer verlassen', async ({
    browser,
  }, testInfo) => {
    const gmPage = await (await browser.newContext()).newPage();
    const playerPage = await (await browser.newContext()).newPage();
    await registerViaPage(gmPage, aUser(testInfo, 'Sina'));
    await createCampaign(gmPage, { name: 'Verschollen auf Maligol', edition: '2014' });
    await gmPage.getByRole('link', { name: 'Mitglieder' }).click();
    await gmPage.getByRole('button', { name: 'Link erstellen' }).click();
    const inviteUrl = await gmPage.getByRole('textbox', { name: 'Einladungslink' }).inputValue();
    await registerViaPage(playerPage, aUser(testInfo, 'Paul'));
    await playerPage.goto(inviteUrl);
    await playerPage.getByRole('button', { name: 'Beitreten' }).click();

    await expect(playerPage.getByRole('button', { name: 'Name und Beschreibung bearbeiten' })).toHaveCount(0);
    await playerPage.getByRole('link', { name: 'Mitglieder' }).click();
    await expect(playerPage.getByRole('heading', { name: 'Einladungen' })).toHaveCount(0);
    await playerPage.getByRole('button', { name: 'Abenteuer verlassen' }).click();
    await playerPage.getByRole('button', { name: 'Wirklich verlassen?' }).click();

    await expect(playerPage).toHaveURL(/\/campaigns$/);
    await expect(playerPage.getByText('Verschollen auf Maligol')).toHaveCount(0);
  });

  test('Given eine SL, When sie die Beschreibung ihres Abenteuers ändert, Then steht die neue in der Übersicht', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Sina'));
    await createCampaign(page, { name: 'Grabmal der Vernichtung', edition: '2014' });

    await page.getByRole('button', { name: 'Name und Beschreibung bearbeiten' }).click();
    await page.getByLabel('Beschreibung').fill('Ein Fluch liegt auf Chult.');
    await page.getByRole('button', { name: 'Speichern' }).click();

    await expect(page.getByText('Ein Fluch liegt auf Chult.')).toBeVisible();
    await page.reload();
    await expect(page.getByText('Ein Fluch liegt auf Chult.')).toBeVisible();
  });

  test('Given ein fremdes Abenteuer, When ein Nicht-Mitglied die Adresse aufruft, Then existiert es für ihn nicht', async ({
    browser,
  }, testInfo) => {
    const gmPage = await (await browser.newContext()).newPage();
    const strangerPage = await (await browser.newContext()).newPage();
    await registerViaPage(gmPage, aUser(testInfo, 'Sina'));
    await createCampaign(gmPage, { name: 'Geheimes Abenteuer', edition: '2014' });
    const campaignUrl = gmPage.url();
    await registerViaPage(strangerPage, aUser(testInfo, 'Fremd'));

    const response = await strangerPage.goto(campaignUrl);

    expect(response?.status()).toBe(404);
    await expect(strangerPage.getByText('Geheimes Abenteuer')).toHaveCount(0);
  });
});
