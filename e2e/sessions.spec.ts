import { type Browser, expect, type Page, test, type TestInfo } from '@playwright/test';
import { aUser, createCampaign, createHighElfWizard, registerViaPage } from './support';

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

/** Mira leitet „Der Schwarze Turm“, Lyra und Morn spielen mit. */
async function aTable(browser: Browser, testInfo: TestInfo) {
  const gm = await newPage(browser);
  const lyra = await newPage(browser);
  const morn = await newPage(browser);
  await registerViaPage(gm, aUser(testInfo, 'Mira'));
  await createCampaign(gm, { name: 'Der Schwarze Turm', edition: '2014' });
  const campaignUrl = gm.url();
  for (const [player, name] of [
    [lyra, 'Lyra'],
    [morn, 'Morn'],
  ] as const) {
    await registerViaPage(player, aUser(testInfo, name));
    await player.goto(await inviteLink(gm, campaignUrl));
    await player.getByRole('button', { name: 'Beitreten' }).click();
    await expect(player.getByRole('link', { name: 'Helden' })).toBeVisible();
  }
  return { gm, lyra, morn, campaignUrl, sessionsUrl: `${campaignUrl}/sessions` };
}

/** Auf dem Handy ist die Chronik eingeklappt. */
async function openSessionList(page: Page): Promise<void> {
  const toggle = page.getByRole('button', { name: 'Sessions', exact: true });
  if (await toggle.isVisible()) {
    await toggle.click();
  }
}

async function newSession(page: Page, sessionsUrl: string): Promise<void> {
  await page.goto(sessionsUrl);
  await openSessionList(page);
  await page.getByRole('button', { name: 'Neue Session' }).click();
  await expect(page.getByRole('button', { name: 'Speichern' })).toBeVisible();
}

function textOf(page: Page, name: string) {
  return page.getByRole('textbox', { name, exact: true });
}

async function write(page: Page, name: string, text: string): Promise<void> {
  await page.getByRole('region', { name }).getByRole('button', { name: 'Quelltext' }).click();
  await textOf(page, name).click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.insertText(text);
}

async function save(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Speichern' }).click();
  await expect(page.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
}

function contributionsOf(page: Page) {
  return page.getByRole('region', { name: 'Beiträge' });
}

async function writeContribution(page: Page, text: string): Promise<void> {
  await page.getByRole('button', { name: 'Beitrag schreiben' }).click();
  await textOf(page, 'Beitrag').click();
  await page.keyboard.insertText(text);
}

async function saveContribution(page: Page): Promise<void> {
  await contributionsOf(page).getByRole('button', { name: 'Speichern' }).click();
  await expect(page.getByRole('button', { name: 'Beitrag schreiben' })).toBeVisible();
}

test.describe('Sessions', () => {
  test('eine neue Session bekommt Nummer und Datum; die Chronik zeigt die neueste zuerst', async ({
    browser,
  }, testInfo) => {
    const { lyra, sessionsUrl } = await aTable(browser, testInfo);
    await newSession(lyra, sessionsUrl);
    await lyra.getByLabel('Titel').fill('Die Brosche');
    await lyra.getByLabel('Tag im Spiel').fill('9');
    await write(lyra, 'Bericht', 'Wir erreichten die Stadt.');
    await save(lyra);

    await expect(lyra.getByRole('heading', { name: 'Session 1: Die Brosche' })).toBeVisible();
    await expect(lyra.getByText('Wir erreichten die Stadt.')).toBeVisible();
    await expect(lyra.getByText('· Tag 9', { exact: true })).toBeVisible();

    await newSession(lyra, sessionsUrl);
    await save(lyra);
    await lyra.goto(sessionsUrl);
    await expect(lyra.getByRole('heading', { name: 'Session 2', exact: true })).toBeVisible();
    await openSessionList(lyra);
    const entries = lyra.getByRole('navigation', { name: 'Sessions' }).getByRole('listitem');
    await expect(entries.first()).toContainText('Session 2');
    await expect(entries.nth(1)).toContainText('Die Brosche');
  });

  test('den Rückblick schreibt nur die SL; Geheimblöcke sieht nur sie und sie überstehen Mitspieler', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, sessionsUrl } = await aTable(browser, testInfo);
    await newSession(gm, sessionsUrl);
    await write(gm, 'Was bisher geschah', 'Die Gruppe entkam.');
    await write(gm, 'Bericht', 'Offen.\n\n> [!sl]\n> Maren war verkleidet.');
    await save(gm);
    const url = gm.url();

    await lyra.goto(url);
    await expect(lyra.getByRole('region', { name: 'Was bisher geschah' })).toContainText('Die Gruppe entkam.');
    await expect(lyra.locator('body')).not.toContainText('verkleidet');
    await lyra.getByRole('link', { name: 'Bearbeiten' }).click();
    await expect(textOf(lyra, 'Bericht')).toBeVisible();
    await expect(textOf(lyra, 'Was bisher geschah')).toHaveCount(0);
    await expect(lyra.getByRole('button', { name: 'Geheimblock' })).toHaveCount(0);
    await write(lyra, 'Bericht', 'Offen, ergänzt von Lyra.');
    await save(lyra);

    await gm.reload();
    await expect(gm.getByRole('region', { name: 'Bericht' })).toContainText('Offen, ergänzt von Lyra.');
    await expect(gm.getByRole('region', { name: 'Nur SL' })).toContainText('Maren war verkleidet.');
    await expect(gm.getByRole('region', { name: 'Was bisher geschah' })).toContainText('Die Gruppe entkam.');
  });

  test('Beiträge haben ihre eigene Sichtbarkeit: Gruppe, Privat und Privat + SL', async ({ browser }, testInfo) => {
    const { gm, lyra, morn, sessionsUrl } = await aTable(browser, testInfo);
    await newSession(gm, sessionsUrl);
    await save(gm);
    const url = gm.url();

    await lyra.goto(url);
    await writeContribution(lyra, 'Für alle sichtbar');
    await saveContribution(lyra);
    await writeContribution(lyra, 'Nur für mich');
    await lyra.getByRole('button', { name: 'Sichtbarkeit: Gruppe' }).click();
    await lyra.getByRole('radio', { name: 'Privat', exact: true }).click();
    await lyra.keyboard.press('Escape');
    await saveContribution(lyra);
    await writeContribution(lyra, 'Heimlich an die SL');
    await lyra.getByRole('button', { name: 'Sichtbarkeit: Gruppe' }).click();
    await lyra.getByRole('radio', { name: 'Privat + SL' }).click();
    await lyra.keyboard.press('Escape');
    await saveContribution(lyra);

    await gm.reload();
    await expect(contributionsOf(gm)).toContainText('Für alle sichtbar');
    await expect(contributionsOf(gm)).toContainText('Heimlich an die SL');
    await expect(contributionsOf(gm)).not.toContainText('Nur für mich');

    await morn.goto(url);
    await expect(contributionsOf(morn)).toContainText('Für alle sichtbar');
    await expect(morn.locator('body')).not.toContainText('Nur für mich');
    await expect(morn.locator('body')).not.toContainText('Heimlich an die SL');

    await expect(contributionsOf(lyra).getByRole('article')).toHaveCount(3);
  });

  test('nur wer einen Beitrag schrieb, ändert ihn; andere sehen keinen Knopf dafür', async ({ browser }, testInfo) => {
    const { lyra, morn, sessionsUrl } = await aTable(browser, testInfo);
    await newSession(lyra, sessionsUrl);
    await save(lyra);
    const url = lyra.url();
    await writeContribution(lyra, 'Erste Fassung');
    await saveContribution(lyra);

    await morn.goto(url);
    const seenByMorn = contributionsOf(morn).getByRole('article');
    await expect(seenByMorn).toContainText('Erste Fassung');
    await expect(seenByMorn.getByRole('button')).toHaveCount(0);

    await contributionsOf(lyra).getByRole('article').getByRole('button', { name: 'Bearbeiten' }).click();
    await textOf(lyra, 'Beitrag').click();
    await lyra.keyboard.press('ControlOrMeta+a');
    await lyra.keyboard.insertText('Zweite Fassung');
    await saveContribution(lyra);
    await expect(contributionsOf(lyra)).toContainText('Zweite Fassung');
  });

  test('wer dabei war, steht an der Session; löschen darf nur die SL', async ({ browser }, testInfo) => {
    const { gm, lyra, campaignUrl, sessionsUrl } = await aTable(browser, testInfo);
    await createHighElfWizard(lyra, 'Elaria');
    await lyra.goto(`${lyra.url()}?reiter=profil`);
    await lyra.getByRole('button', { name: 'Einbringen' }).click();
    await expect(lyra.getByRole('link', { name: 'Der Schwarze Turm' }).first()).toBeVisible();

    await newSession(lyra, sessionsUrl);
    await lyra.getByRole('checkbox', { name: 'Elaria' }).check();
    await save(lyra);
    await expect(lyra.getByText('Elaria')).toBeVisible();
    const url = lyra.url();
    await expect(lyra.getByRole('button', { name: 'Session löschen' })).toHaveCount(0);

    await gm.goto(url);
    await gm.getByRole('button', { name: 'Session löschen' }).click();
    await gm.getByRole('button', { name: 'Wirklich löschen' }).click();
    await expect(gm).toHaveURL(`${campaignUrl}/sessions`);
    await expect(gm.getByText('Noch keine Sessions.')).toBeVisible();
  });

  test('Links aus Sessions erscheinen im Wiki unter „Erwähnt in“, aber nicht aus Geheimblöcken', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sessionsUrl } = await aTable(browser, testInfo);
    await gm.goto(`${campaignUrl}/wiki/new`);
    await gm.getByLabel('Titel').fill('Odalric');
    await gm.getByRole('button', { name: 'Anlegen' }).click();
    await expect(gm.getByRole('button', { name: 'Speichern' })).toBeVisible();
    await gm.getByRole('button', { name: 'Speichern' }).click();
    await expect(gm.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
    const pageUrl = gm.url();

    await newSession(gm, sessionsUrl);
    await gm.getByLabel('Titel').fill('Offen');
    await write(gm, 'Bericht', 'Wir trafen [[Odalric]].');
    await save(gm);
    await expect(gm.getByRole('region', { name: 'Bericht' }).getByRole('link', { name: 'Odalric' })).toBeVisible();

    await newSession(gm, sessionsUrl);
    await gm.getByLabel('Titel').fill('Geheim');
    await write(gm, 'Bericht', '> [!sl]\n> [[Odalric]] war auch da.');
    await save(gm);

    await gm.goto(pageUrl);
    const seenByGm = gm.getByRole('region', { name: 'Erwähnt in' });
    await expect(seenByGm.getByRole('link', { name: /Offen/ })).toBeVisible();
    await expect(seenByGm.getByRole('link', { name: /Geheim/ })).toBeVisible();

    await lyra.goto(pageUrl);
    const seenByLyra = lyra.getByRole('region', { name: 'Erwähnt in' });
    await expect(seenByLyra.getByRole('link', { name: /Offen/ })).toBeVisible();
    await expect(seenByLyra.getByRole('link', { name: /Geheim/ })).toHaveCount(0);
  });

  test('wer gleichzeitig ändert, wird gewarnt und überschreibt niemanden stillschweigend', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, sessionsUrl } = await aTable(browser, testInfo);
    await newSession(gm, sessionsUrl);
    await save(gm);
    const url = gm.url();
    await lyra.goto(url);
    await lyra.getByRole('link', { name: 'Bearbeiten' }).click();
    await write(lyra, 'Bericht', 'Fassung von Lyra');

    await gm.getByRole('link', { name: 'Bearbeiten' }).click();
    await write(gm, 'Bericht', 'Fassung der SL');
    await save(gm);

    await expect(lyra.getByText('Jemand anderes hat die Seite inzwischen geändert.')).toBeVisible({ timeout: 20_000 });
    await expect(textOf(lyra, 'Bericht')).toContainText('Fassung von Lyra');
    await lyra.getByRole('button', { name: 'Meine Fassung speichern' }).click();
    await expect(lyra.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
    await expect(gm.getByRole('region', { name: 'Bericht' })).toContainText('Fassung von Lyra', { timeout: 20_000 });
  });
});
