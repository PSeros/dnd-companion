import { type Browser, expect, type Page, test, type TestInfo } from '@playwright/test';
import { aUser, createCampaign, registerViaPage } from './support';

async function newPage(browser: Browser): Promise<Page> {
  return (await browser.newContext()).newPage();
}

async function inviteLink(gm: Page, campaignUrl: string): Promise<string> {
  await gm.goto(`${campaignUrl}/members`);
  await gm.getByRole('button', { name: 'Link erstellen' }).click();
  const row = gm.getByTestId('invite-row').filter({ hasText: '0 von 1 genutzt' });
  await expect(row).toHaveCount(1);
  return row.getByRole('textbox', { name: 'Einladungslink' }).inputValue();
}

/** Mira leitet „Der Schwarze Turm“, Lyra spielt mit. */
async function aTable(browser: Browser, testInfo: TestInfo) {
  const gm = await newPage(browser);
  const lyra = await newPage(browser);
  await registerViaPage(gm, aUser(testInfo, 'Mira'));
  await createCampaign(gm, { name: 'Der Schwarze Turm', edition: '2014' });
  const campaignUrl = gm.url();
  await registerViaPage(lyra, aUser(testInfo, 'Lyra'));
  await lyra.goto(await inviteLink(gm, campaignUrl));
  await lyra.getByRole('button', { name: 'Beitreten' }).click();
  await expect(lyra.getByRole('link', { name: 'Helden' })).toBeVisible();
  return { gm, lyra, campaignUrl };
}

async function writeIn(page: Page, name: string, text: string): Promise<void> {
  await page.getByRole('region', { name }).getByRole('button', { name: 'Quelltext' }).click();
  await page.getByRole('textbox', { name, exact: true }).click();
  await page.keyboard.insertText(text);
}

async function aWikiPage(page: Page, campaignUrl: string, content: { title: string; body: string }): Promise<void> {
  await page.goto(`${campaignUrl}/wiki/new`);
  await page.getByLabel('Titel').fill(content.title);
  await page.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.getByRole('button', { name: 'Speichern' })).toBeVisible();
  await page.getByRole('button', { name: 'Quelltext' }).click();
  await page.getByRole('textbox', { name: 'Text', exact: true }).click();
  await page.keyboard.insertText(content.body);
  await page.getByRole('button', { name: 'Speichern' }).click();
  await expect(page.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
}

async function aNote(page: Page, campaignUrl: string, content: { title: string; body: string }): Promise<void> {
  await page.goto(`${campaignUrl}/notes`);
  await page.getByRole('button', { name: 'Neue Notiz' }).click();
  const dialog = page.getByRole('dialog', { name: 'Neue Notiz' });
  await dialog.getByRole('textbox', { name: 'Titel' }).fill(content.title);
  await dialog.getByRole('button', { name: 'Quelltext' }).click();
  await dialog.getByRole('textbox', { name: 'Text', exact: true }).click();
  await page.keyboard.insertText(content.body);
  await dialog.getByRole('button', { name: 'Speichern' }).click();
  await expect(dialog).toHaveCount(0);
}

async function search(page: Page, query: string): Promise<void> {
  await page.getByRole('button', { name: 'Suchen' }).click();
  await page.getByPlaceholder('Wiki, Notizen, Zauber, Regeln …').fill(query);
}

test.describe('Schnellsuche in Wiki, Sessions und Notizen', () => {
  test('führt zur Wiki-Seite und findet auch Wörter im Text', async ({ browser }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await aWikiPage(gm, campaignUrl, { title: 'Odalric', body: 'Zöllner in Sturmwacht.' });
    await lyra.goto(campaignUrl);

    await search(lyra, 'zöllner');
    const hit = lyra.getByRole('option', { name: /Odalric/ });
    await expect(hit).toContainText('Zöllner in Sturmwacht.');
    await hit.click();

    await expect(lyra.getByRole('heading', { name: 'Odalric' })).toBeVisible();
    await expect(lyra).toHaveURL(/\/wiki\/[0-9a-f-]{36}$/);
  });

  test('führt zur Session', async ({ browser }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await gm.goto(`${campaignUrl}/sessions`);
    const toggle = gm.getByRole('button', { name: 'Sessions', exact: true });
    if (await toggle.isVisible()) {
      await toggle.click();
    }
    await gm.getByRole('button', { name: 'Neue Session' }).click();
    await expect(gm.getByRole('button', { name: 'Speichern' })).toBeVisible();
    await writeIn(gm, 'Bericht', 'Wir fanden die Brosche im Sumpf.');
    await gm.getByRole('button', { name: 'Speichern' }).click();
    await expect(gm.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
    await gm.goto(campaignUrl);

    await search(gm, 'brosche');
    await gm.getByRole('option', { name: /Session 1/ }).click();

    await expect(gm.getByRole('heading', { name: 'Session 1' })).toBeVisible();
  });

  test('öffnet für eine Notiz die Pinnwand, gefiltert auf sie', async ({ browser }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await aNote(gm, campaignUrl, { title: 'Schulden', body: 'Thorin 10 GM' });
    await aNote(gm, campaignUrl, { title: 'Merksatz', body: 'Etwas anderes' });
    await gm.goto(campaignUrl);

    await search(gm, 'thorin');
    await gm.getByRole('option', { name: /Schulden/ }).click();

    await expect(gm.getByRole('searchbox', { name: 'Notizen durchsuchen' })).toHaveValue('Schulden');
    await expect(gm.getByRole('article')).toHaveCount(1);
    await expect(gm.getByRole('article', { name: 'Schulden' })).toBeVisible();
  });

  test('verrät Mitspielern weder Geheimblöcke noch fremde private Notizen', async ({ browser }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await aWikiPage(gm, campaignUrl, { title: 'Maren', body: 'Händlerin.\n\n> [!sl]\n> Die Verräterin' });
    await aNote(gm, campaignUrl, { title: 'Plan der SL', body: 'Die Verräterin schlägt zu' });

    await gm.goto(campaignUrl);
    await search(gm, 'verräterin');
    await expect(gm.getByRole('option', { name: /Maren/ })).toBeVisible();
    await expect(gm.getByRole('option', { name: /Plan der SL/ })).toBeVisible();

    await lyra.goto(campaignUrl);
    await search(lyra, 'verräterin');
    await expect(lyra.getByText('Keine Treffer.')).toBeVisible();
    await expect(lyra.getByRole('option')).toHaveCount(0);

    await lyra.getByPlaceholder('Wiki, Notizen, Zauber, Regeln …').fill('maren');
    const maren = lyra.getByRole('option', { name: /Maren/ });
    await expect(maren).toBeVisible();
    await expect(maren).not.toContainText('Verräterin');
  });

  test('sucht außerhalb eines Abenteuers in allen eigenen und nennt das Abenteuer', async ({ browser }, testInfo) => {
    const { gm, campaignUrl } = await aTable(browser, testInfo);
    await aWikiPage(gm, campaignUrl, { title: 'Sturmwacht', body: '' });
    await gm.goto('/characters');

    await search(gm, 'sturmwacht');

    await expect(gm.getByRole('option', { name: /Sturmwacht/ })).toContainText('Der Schwarze Turm');
  });
});
