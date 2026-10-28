import { expect, type Page, test } from '@playwright/test';
import { aUser, createCampaign, register, registerViaPage } from './support';

async function createHomebrewSpell(page: Page, name: string): Promise<void> {
  await page.goto('/homebrew');
  await page.getByRole('link', { name: 'Neuer Zauber' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill(name);
  await page.getByRole('textbox', { name: 'Reichweite' }).fill('9 m');
  await page.getByRole('checkbox', { name: 'Barde' }).check();
  await page.getByRole('textbox', { name: 'Beschreibung' }).fill('Glitzernder **Staub** legt sich auf die Ziele.');
  await page.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}

test.describe('Homebrew', () => {
  test('Given ein eigener Zauber, When er angelegt ist, Then steht er als Homebrew im Kompendium', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Fee'));

    await createHomebrewSpell(page, 'Feenstaub');

    await page.goto('/compendium/spells?quelle=homebrew');
    await page.getByRole('link', { name: 'Feenstaub' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Feenstaub' })).toBeVisible();
    await expect(page.getByText('Quelle: Homebrew')).toBeVisible();
    await expect(page.getByText('Staub', { exact: true })).toBeVisible();
  });

  test('Given ein Spieler teilt seinen Zauber mit dem Abenteuer, When die SL dort sucht, Then findet sie ihn', async ({
    browser,
  }, testInfo) => {
    const gmPage = await (await browser.newContext()).newPage();
    const playerPage = await (await browser.newContext()).newPage();
    await registerViaPage(gmPage, aUser(testInfo, 'Morn'));
    await createCampaign(gmPage, { name: 'Feenwald', edition: '2014' });
    const campaignUrl = gmPage.url();
    await gmPage.getByRole('link', { name: 'Mitglieder' }).click();
    await gmPage.getByRole('button', { name: 'Link erstellen' }).click();
    const inviteUrl = await gmPage.getByRole('textbox', { name: 'Einladungslink' }).inputValue();
    await playerPage.goto(inviteUrl);
    await playerPage.getByRole('link', { name: 'Registrieren' }).last().click();
    await register(playerPage, aUser(testInfo, 'Lyra'));
    await playerPage.getByRole('button', { name: 'Beitreten' }).click();
    await expect(playerPage.getByRole('heading', { level: 1, name: 'Feenwald' })).toBeVisible();

    await createHomebrewSpell(playerPage, 'Funkenregen');
    await playerPage.getByRole('button', { name: 'In Feenwald teilen' }).click();
    await expect(playerPage.getByRole('button', { name: 'In Feenwald nicht mehr teilen' })).toBeVisible();

    await gmPage.goto(`${campaignUrl}/spells?quelle=homebrew`);
    await expect(gmPage.getByRole('link', { name: 'Funkenregen' })).toBeVisible();
  });
});
