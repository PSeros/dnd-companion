import { type Browser, expect, type Locator, type Page, test, type TestInfo } from '@playwright/test';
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

/** Mira leitet „Der Schwarze Turm“, Lyra und Morn spielen mit; alle stehen auf der Pinnwand. */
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
  const notesUrl = `${campaignUrl}/notes`;
  for (const page of [gm, lyra, morn]) {
    await page.goto(notesUrl);
    await expect(page.getByRole('heading', { name: 'Notizen' })).toBeVisible();
  }
  return { gm, lyra, morn, campaignUrl, notesUrl };
}

interface NewNote {
  readonly title: string;
  readonly body?: string;
  /** Vorgabe ist „Privat“, also die sichere Wahl */
  readonly audience?: 'Gruppe' | 'Privat + SL';
}

async function writeNote(page: Page, note: NewNote): Promise<void> {
  await page.getByRole('button', { name: 'Neue Notiz' }).click();
  const dialog = page.getByRole('dialog', { name: 'Neue Notiz' });
  await dialog.getByRole('textbox', { name: 'Titel' }).fill(note.title);
  if (note.body !== undefined) {
    await dialog.getByRole('button', { name: 'Quelltext' }).click();
    await dialog.getByRole('textbox', { name: 'Text', exact: true }).click();
    await page.keyboard.insertText(note.body);
  }
  if (note.audience !== undefined) {
    await dialog.getByRole('button', { name: 'Sichtbarkeit: Privat' }).click();
    await page.getByRole('radio', { name: note.audience, exact: true }).click();
    await page.keyboard.press('Escape');
  }
  await dialog.getByRole('button', { name: 'Speichern' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(card(page, note.title)).toBeVisible();
}

function card(page: Page, title: string) {
  return page.getByRole('article', { name: title, exact: true });
}

/** Ein durchsichtiges Elternelement macht den Knopf unsichtbar, auch wenn er für Playwright sichtbar bleibt. */
function shownOpacity(locator: Locator): Promise<number> {
  return locator.evaluate((element) => {
    let opacity = 1;
    for (let node: Element | null = element; node !== null; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity);
    }
    return opacity;
  });
}

async function choose(page: Page, filter: string, option: string): Promise<void> {
  await page.getByRole('combobox', { name: filter }).click();
  await page.getByRole('option', { name: option, exact: true }).click();
}

test.describe('Notizen', () => {
  test('eine neue Notiz ist privat, bis ihr Verfasser sie teilt', async ({ browser }, testInfo) => {
    const { gm, lyra, morn } = await aTable(browser, testInfo);
    await writeNote(lyra, { title: 'Nur für mich', body: 'Mein Geheimnis' });
    await writeNote(lyra, { title: 'Für alle', body: 'Seil kaufen', audience: 'Gruppe' });
    await writeNote(lyra, { title: 'An die SL', body: 'Frage zum Bruder', audience: 'Privat + SL' });

    await expect(card(lyra, 'Nur für mich')).toContainText('Privat');
    await expect(card(lyra, 'Nur für mich')).toContainText('du');

    await gm.reload();
    await expect(card(gm, 'Für alle')).toContainText('Lyra');
    await expect(card(gm, 'An die SL')).toBeVisible();
    await expect(gm.locator('body')).not.toContainText('Mein Geheimnis');

    await morn.reload();
    await expect(card(morn, 'Für alle')).toBeVisible();
    await expect(morn.locator('body')).not.toContainText('Frage zum Bruder');
    await expect(morn.locator('body')).not.toContainText('Mein Geheimnis');
  });

  test('neue Notizen erscheinen bei den anderen von selbst', async ({ browser }, testInfo) => {
    const { lyra, morn } = await aTable(browser, testInfo);

    await writeNote(lyra, { title: 'Treffpunkt', body: 'Am Hafen', audience: 'Gruppe' });

    await expect(card(morn, 'Treffpunkt')).toContainText('Am Hafen', { timeout: 20_000 });
  });

  test('Häkchen setzt jeder direkt auf der Karte, und sie überstehen ein Neuladen', async ({ browser }, testInfo) => {
    const { lyra, morn } = await aTable(browser, testInfo);
    await writeNote(lyra, { title: 'Einkauf', body: '- [ ] Seil\n- [ ] Öl\n- [ ] Fackeln', audience: 'Gruppe' });
    await morn.reload();
    const list = card(morn, 'Einkauf');

    await list.getByRole('checkbox', { name: 'Seil' }).check();
    await list.getByRole('checkbox', { name: 'Öl' }).check();
    await list.getByRole('checkbox', { name: 'Fackeln' }).check();
    await list.getByRole('checkbox', { name: 'Öl' }).uncheck();
    await expect(list.getByRole('checkbox', { name: 'Öl' })).not.toBeChecked();
    await morn.waitForLoadState('networkidle');

    await morn.reload();
    await expect(card(morn, 'Einkauf').getByRole('checkbox', { name: 'Seil' })).toBeChecked();
    await expect(card(morn, 'Einkauf').getByRole('checkbox', { name: 'Öl' })).not.toBeChecked();
    await expect(card(morn, 'Einkauf').getByRole('checkbox', { name: 'Fackeln' })).toBeChecked();
    await expect(card(lyra, 'Einkauf').getByRole('checkbox', { name: 'Seil' })).toBeChecked({ timeout: 20_000 });
  });

  test('Geheimblöcke der SL sieht nur sie, auch nachdem ein Mitspieler abgehakt hat', async ({ browser }, testInfo) => {
    const { gm, lyra } = await aTable(browser, testInfo);
    await writeNote(gm, {
      title: 'Vorräte',
      body: '- [ ] Seil\n\n> [!sl]\n> Das Seil ist morsch',
      audience: 'Gruppe',
    });
    await lyra.reload();
    await expect(card(lyra, 'Vorräte')).not.toContainText('morsch');

    await card(lyra, 'Vorräte').getByRole('checkbox', { name: 'Seil' }).check();
    await expect(card(gm, 'Vorräte').getByRole('checkbox', { name: 'Seil' })).toBeChecked({ timeout: 20_000 });

    await gm.reload();
    await expect(card(gm, 'Vorräte').getByRole('region', { name: 'Nur SL' })).toContainText('Das Seil ist morsch');
    await lyra.reload();
    await expect(lyra.locator('body')).not.toContainText('morsch');
  });

  test('Angepinntes steht vorn; pinnen, ändern und löschen darf nur der Verfasser', async ({ browser }, testInfo) => {
    const { gm, lyra, morn } = await aTable(browser, testInfo);
    await writeNote(lyra, { title: 'Älter', audience: 'Gruppe' });
    await writeNote(lyra, { title: 'Neuer', audience: 'Gruppe' });
    const titles = (page: Page) => page.getByRole('article').getByRole('heading').allTextContents();
    expect(await titles(lyra)).toEqual(['Neuer', 'Älter']);

    await card(lyra, 'Älter').getByRole('button', { name: 'Anpinnen' }).click();
    await expect(card(lyra, 'Älter').getByRole('button', { name: 'Anpinnen' })).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => titles(lyra)).toEqual(['Älter', 'Neuer']);

    await morn.reload();
    await expect(card(morn, 'Älter').getByRole('img', { name: 'Angepinnt' })).toBeVisible();
    await expect(card(morn, 'Älter').getByRole('button')).toHaveCount(0);

    await card(lyra, 'Neuer').getByRole('button', { name: 'Bearbeiten' }).click();
    const dialog = lyra.getByRole('dialog', { name: 'Notiz bearbeiten' });
    await dialog.getByRole('textbox', { name: 'Titel' }).fill('Geändert');
    await dialog.getByRole('button', { name: 'Speichern' }).click();
    await expect(card(lyra, 'Geändert')).toBeVisible();

    await gm.reload();
    await expect(card(gm, 'Geändert').getByRole('button', { name: 'Bearbeiten' })).toHaveCount(0);
    await card(gm, 'Geändert').getByRole('button', { name: 'Notiz löschen' }).click();
    await gm.mouse.move(0, 0);
    await expect.poll(() => shownOpacity(card(gm, 'Geändert').getByRole('button', { name: 'Abbrechen' }))).toBe(1);
    await card(gm, 'Geändert').getByRole('button', { name: 'Wirklich löschen' }).click();
    await expect(card(gm, 'Geändert')).toHaveCount(0);
  });

  test('Suche und Filter halten die Pinnwand überschaubar', async ({ browser }, testInfo) => {
    const { gm, lyra } = await aTable(browser, testInfo);
    await writeNote(lyra, { title: 'Einkauf', body: 'Seil und Öl', audience: 'Gruppe' });
    await writeNote(lyra, { title: 'Bruder', body: 'Taucht er auf?', audience: 'Privat + SL' });
    await writeNote(gm, { title: 'Sumpfkarte', body: 'Drei Tage', audience: 'Gruppe' });
    await lyra.reload();
    await gm.reload();

    await lyra.getByRole('searchbox', { name: 'Notizen durchsuchen' }).fill('seil');
    await expect(lyra.getByRole('article')).toHaveCount(1);
    await expect(card(lyra, 'Einkauf')).toBeVisible();
    await lyra.getByRole('searchbox', { name: 'Notizen durchsuchen' }).fill('gibt es nicht');
    await expect(lyra.getByText('Keine passenden Notizen.')).toBeVisible();
    await lyra.getByRole('searchbox', { name: 'Notizen durchsuchen' }).fill('');

    await choose(lyra, 'Von', 'Von: mir');
    await expect(card(lyra, 'Sumpfkarte')).toHaveCount(0);
    await expect(lyra.getByRole('article')).toHaveCount(2);
    await choose(lyra, 'Sichtbar', 'Sichtbar: Privat + SL');
    await expect(lyra.getByRole('article')).toHaveCount(1);
    await expect(card(lyra, 'Bruder')).toBeVisible();

    await choose(gm, 'Von', 'Von: Lyra');
    await expect(card(gm, 'Sumpfkarte')).toHaveCount(0);
    await choose(gm, 'Sortierung', 'Nach Titel');
    await expect(gm.getByRole('article').first()).toHaveAccessibleName('Bruder');
  });

  test('Wikilinks führen ins Wiki und folgen einer Umbenennung', async ({ browser }, testInfo) => {
    const { gm, lyra, campaignUrl } = await aTable(browser, testInfo);
    await gm.goto(`${campaignUrl}/wiki/new`);
    await gm.getByLabel('Titel').fill('Odalric');
    await gm.getByRole('button', { name: 'Anlegen' }).click();
    await expect(gm.getByRole('button', { name: 'Speichern' })).toBeVisible();
    await gm.getByRole('button', { name: 'Speichern' }).click();
    await expect(gm.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();

    await lyra.reload();
    await writeNote(lyra, { title: 'Frage', body: 'Wer ist [[Odalric]]?' });
    await expect(card(lyra, 'Frage').getByRole('link', { name: 'Odalric' })).toBeVisible();

    await gm.getByRole('link', { name: 'Bearbeiten' }).click();
    await gm.getByLabel('Titel').fill('Odalric Fahl');
    await gm.getByRole('button', { name: 'Speichern' }).click();
    await expect(gm.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();

    await lyra.reload();
    await expect(card(lyra, 'Frage').getByRole('link', { name: 'Odalric Fahl' })).toBeVisible();
  });

  test('geänderter Text geht durch einen Klick daneben nicht verloren', async ({ browser }, testInfo) => {
    const { lyra } = await aTable(browser, testInfo);
    await lyra.getByRole('button', { name: 'Neue Notiz' }).click();
    const dialog = lyra.getByRole('dialog', { name: 'Neue Notiz' });
    await dialog.getByRole('textbox', { name: 'Titel' }).fill('Halb geschrieben');

    await lyra.mouse.click(5, 5);
    await lyra.keyboard.press('Escape');

    await expect(dialog.getByRole('textbox', { name: 'Titel' })).toHaveValue('Halb geschrieben');
    await dialog.getByRole('button', { name: 'Abbrechen' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(lyra.getByText('Noch keine Notizen.')).toBeVisible();
  });

  test('wer gleichzeitig ändert, wird gewarnt und überschreibt niemanden stillschweigend', async ({
    browser,
  }, testInfo) => {
    const { lyra, morn } = await aTable(browser, testInfo);
    await writeNote(lyra, { title: 'Einkauf', body: '- [ ] Seil', audience: 'Gruppe' });
    await card(lyra, 'Einkauf').getByRole('button', { name: 'Bearbeiten' }).click();
    const dialog = lyra.getByRole('dialog', { name: 'Notiz bearbeiten' });
    await dialog.getByRole('textbox', { name: 'Titel' }).fill('Einkauf für morgen');

    await morn.reload();
    await card(morn, 'Einkauf').getByRole('checkbox', { name: 'Seil' }).check();

    await expect(dialog.getByText('Jemand anderes hat die Seite inzwischen geändert.')).toBeVisible({
      timeout: 20_000,
    });
    await expect(dialog.getByRole('textbox', { name: 'Titel' })).toHaveValue('Einkauf für morgen');
    await dialog.getByRole('button', { name: 'Meine Fassung speichern' }).click();
    await expect(card(lyra, 'Einkauf für morgen')).toBeVisible();
  });
});
