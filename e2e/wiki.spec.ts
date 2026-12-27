import { fileURLToPath } from 'node:url';
import { type Browser, expect, type Locator, type Page, test, type TestInfo } from '@playwright/test';
import { aUser, createCampaign, registerViaPage } from './support';

const PORTRAIT = fileURLToPath(new URL('./fixtures/portrait.png', import.meta.url));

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
  return { gm, lyra, morn, wikiUrl: `${campaignUrl}/wiki` };
}

async function createWikiPage(
  page: Page,
  wikiUrl: string,
  input: { readonly title: string; readonly template?: string; readonly visibility?: string },
): Promise<string> {
  await page.goto(`${wikiUrl}/new`);
  await page.getByLabel('Titel').fill(input.title);
  if (input.template !== undefined) {
    await page.getByLabel('Vorlage').click();
    await page.getByRole('option', { name: input.template }).click();
  }
  if (input.visibility !== undefined) {
    await page.getByLabel('Sichtbarkeit').click();
    await page.getByRole('option', { name: input.visibility }).click();
  }
  await page.getByRole('button', { name: 'Anlegen' }).click();
  await expect(editorOf(page)).toBeVisible();
  return page.url();
}

/** Auf dem Handy liegt der Baum hinter einem Knopf. */
async function openTree(page: Page): Promise<Locator> {
  const toggle = page.getByRole('button', { name: 'Seiten', exact: true });
  if (await toggle.isVisible()) {
    await toggle.click();
  }
  return page.getByRole('navigation', { name: 'Seiten' });
}

function editorOf(page: Page) {
  return page.getByRole('textbox', { name: 'Text', exact: true });
}

function readerOf(page: Page) {
  return page.getByRole('article');
}

async function openEditor(page: Page): Promise<void> {
  if (!page.url().endsWith('/edit')) {
    await page.getByRole('link', { name: 'Bearbeiten' }).click();
    await expect(editorOf(page)).toBeVisible();
  }
}

async function save(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Speichern' }).click();
  await expect(page.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
}

/** Schreibt im Quelltext, weil dort jedes Zeichen genau so dasteht, und speichert. */
async function writeSource(page: Page, text: string): Promise<void> {
  await openEditor(page);
  await page.getByRole('button', { name: 'Quelltext' }).click();
  await editorOf(page).click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(text);
  await save(page);
}

test.describe('Wiki', () => {
  test('Geheimblöcke sieht nur die Spielleitung, und Mitspieler löschen sie beim Bearbeiten nicht', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, wikiUrl } = await aTable(browser, testInfo);
    const pageUrl = await createWikiPage(gm, wikiUrl, { title: 'Odalric' });
    await writeSource(
      gm,
      'Schmuggler aus Sturmwacht.\n\n> [!sl]\n> Arbeitet heimlich für die Hexe.\n\nHat eine Brosche.',
    );

    await lyra.goto(pageUrl.replace(/\/edit$/, ''));
    await expect(readerOf(lyra)).toContainText('Schmuggler aus Sturmwacht.');
    await expect(lyra.locator('body')).not.toContainText('Arbeitet heimlich');
    await openEditor(lyra);
    await expect(lyra.locator('body')).not.toContainText('Arbeitet heimlich');
    await expect(lyra.getByRole('button', { name: 'Geheimblock' })).toHaveCount(0);
    await writeSource(lyra, 'Schmuggler aus Sturmwacht.\n\nHat eine Brosche, sagt Lyra.');

    await gm.reload();
    await expect(readerOf(gm)).toContainText('Arbeitet heimlich für die Hexe.');
    await expect(readerOf(gm)).toContainText('Hat eine Brosche, sagt Lyra.');
  });

  test('Lesen zeigt fertigen Text: Formatierung, Tabellen und Geheimblöcke als „Nur SL“', async ({
    browser,
  }, testInfo) => {
    const { gm, wikiUrl } = await aTable(browser, testInfo);
    await createWikiPage(gm, wikiUrl, { title: 'Hexe' });
    await writeSource(
      gm,
      '# Wesen\n\n**Alt** und böse.\n\n| Ort | Tag |\n| --- | --- |\n| Sumpf | 3 |\n\n> [!sl]\n> Geheim.',
    );

    await expect(readerOf(gm).getByRole('heading', { name: 'Wesen' })).toBeVisible();
    await expect(readerOf(gm).getByRole('cell', { name: 'Sumpf' })).toBeVisible();
    await expect(readerOf(gm).getByRole('region', { name: 'Nur SL' })).toContainText('Geheim.');
    await expect(readerOf(gm)).not.toContainText('[!sl]');
    await expect(readerOf(gm)).not.toContainText('**');
  });

  test('zum Bearbeiten braucht es den Knopf; die Ansicht im Editor bleibt schreibbar', async ({
    browser,
  }, testInfo) => {
    const { gm, wikiUrl } = await aTable(browser, testInfo);
    await createWikiPage(gm, wikiUrl, { title: 'Hexe' });
    await writeSource(gm, '**Alt** und böse.\n\n> [!sl]\n> Geheim.');

    await expect(editorOf(gm)).toHaveCount(0);
    await openEditor(gm);
    await expect(gm.getByRole('button', { name: 'Ansicht' })).toHaveAttribute('aria-pressed', 'true');
    await expect(editorOf(gm)).toContainText('Nur SL');
    await expect(editorOf(gm)).not.toContainText('[!sl]');

    await editorOf(gm).getByText('böse').click();
    await gm.keyboard.press('End');
    await gm.keyboard.type(' Und alt.');
    await save(gm);

    await expect(readerOf(gm)).toContainText('und böse. Und alt.');
  });

  test('ungespeicherte Änderungen gehen nicht durch einen Klick verloren', async ({ browser }, testInfo) => {
    const { gm, wikiUrl } = await aTable(browser, testInfo);
    await createWikiPage(gm, wikiUrl, { title: 'Hexe' });
    await editorOf(gm).click();
    await gm.keyboard.insertText('Noch nicht gespeichert');

    await gm.getByRole('link', { name: 'Abbrechen' }).click();
    await gm.getByRole('button', { name: 'Weiter bearbeiten' }).click();
    await expect(editorOf(gm)).toContainText('Noch nicht gespeichert');

    await gm.getByRole('link', { name: 'Abbrechen' }).click();
    await gm.getByRole('button', { name: 'Verwerfen' }).click();
    await expect(gm.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
    await expect(readerOf(gm)).not.toContainText('Noch nicht gespeichert');
  });

  test('private Seiten sehen weder Spielleitung noch andere; geteilte sehen genau die Ausgewählten', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, morn, wikiUrl } = await aTable(browser, testInfo);
    const editUrl = await createWikiPage(lyra, wikiUrl, { title: 'Lyras Plan', visibility: 'Privat' });
    const pageUrl = editUrl.replace(/\/edit$/, '');
    await writeSource(lyra, 'Vertraulich.');

    await gm.goto(wikiUrl);
    await expect(gm.locator('body')).not.toContainText('Lyras Plan');
    expect((await gm.goto(pageUrl))?.status()).toBe(404);

    await lyra.getByRole('button', { name: 'Sichtbarkeit: Privat' }).click();
    await lyra.getByRole('checkbox', { name: /Morn/ }).click();
    await expect(lyra.getByRole('button', { name: 'Sichtbarkeit: Ausgewählte' })).toBeVisible();

    await morn.goto(pageUrl);
    await expect(readerOf(morn)).toContainText('Vertraulich.');
    expect((await gm.goto(pageUrl))?.status()).toBe(404);
  });

  test('Wikilinks: Vorschläge nach [[, Klick beim Lesen öffnet die Seite, unbekannte Ziele legen sie an', async ({
    browser,
  }, testInfo) => {
    const { gm, wikiUrl } = await aTable(browser, testInfo);
    const targetUrl = (await createWikiPage(gm, wikiUrl, { title: 'Sturmwacht' })).replace(/\/edit$/, '');
    const editUrl = await createWikiPage(gm, wikiUrl, { title: 'Odalric' });
    await gm.getByRole('button', { name: 'Quelltext' }).click();
    await editorOf(gm).click();
    await gm.keyboard.type('Lebt in [[Sturm');
    await gm
      .getByRole('listbox', { name: 'Vorschläge' })
      .getByRole('option', { name: /Sturmwacht/ })
      .click();
    await gm.keyboard.type(' und kennt [[Niemand]].');
    await expect(editorOf(gm)).toContainText('Lebt in [[Sturmwacht]] und kennt [[Niemand]].');
    await save(gm);
    const pageUrl = editUrl.replace(/\/edit$/, '');

    await readerOf(gm).getByRole('link', { name: 'Niemand' }).click();
    await expect(gm).toHaveURL(/\/wiki\/new\?title=Niemand/);
    await expect(gm.getByLabel('Titel')).toHaveValue('Niemand');

    await gm.goto(pageUrl);
    await readerOf(gm).getByRole('link', { name: 'Sturmwacht' }).click();
    await expect(gm).toHaveURL(targetUrl);
  });

  test('Erwähnt in, Vorschau und Links aufs Kompendium; Links folgen einer Umbenennung', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, wikiUrl } = await aTable(browser, testInfo);
    const targetUrl = (await createWikiPage(gm, wikiUrl, { title: 'Sturmwacht' })).replace(/\/edit$/, '');
    await writeSource(gm, 'Hafenstadt im Norden.\n\n> [!sl]\n> Unter der Stadt schläft etwas.');
    const pageUrl = (await createWikiPage(gm, wikiUrl, { title: 'Odalric' })).replace(/\/edit$/, '');
    await writeSource(gm, 'Lebt in [[Sturmwacht]] und nutzt [[Feuerball]].');

    await lyra.goto(pageUrl);
    await readerOf(lyra).getByRole('link', { name: 'Sturmwacht' }).hover();
    await expect(lyra.getByText('Hafenstadt im Norden.')).toBeVisible();
    await expect(lyra.locator('body')).not.toContainText('schläft');

    await lyra.goto(targetUrl);
    const backlinks = lyra.getByRole('region', { name: 'Erwähnt in' });
    await expect(backlinks.getByRole('link', { name: 'Odalric' })).toBeVisible();

    await openEditor(lyra);
    await lyra.getByLabel('Titel').fill('Sturmwacht am Meer');
    await save(lyra);
    await lyra.goto(pageUrl);
    await expect(readerOf(lyra).getByRole('link', { name: 'Sturmwacht am Meer' })).toBeVisible();

    const rule = readerOf(lyra).getByRole('link', { name: 'Feuerball' });
    await expect(rule).toHaveAttribute('data-missing', 'false');
    await rule.click();
    await expect(lyra).toHaveURL(/\/spells\/feuerball/);
  });

  test('Felder des Steckbriefs entstehen nur in der Vorlage, auf der Seite trägt man Werte ein', async ({
    browser,
  }, testInfo) => {
    const { lyra, wikiUrl } = await aTable(browser, testInfo);
    await lyra.goto(`${wikiUrl}/templates`);
    await lyra.getByRole('button', { name: 'Neue Vorlage' }).click();
    await lyra.getByLabel('Name').fill('Schiff');
    await lyra.getByLabel('Typ neuer Seiten').fill('Schiff');
    await lyra.getByRole('button', { name: 'Feld hinzufügen' }).click();
    await lyra.getByLabel('Feldname').fill('Heimathafen');
    await editorOf(lyra).click();
    await lyra.keyboard.insertText('# Crew');
    await lyra.getByRole('button', { name: 'Speichern' }).click();
    await expect(lyra.getByRole('status').filter({ hasText: 'Gespeichert' })).toBeVisible();

    await createWikiPage(lyra, wikiUrl, { title: 'Manticore', template: 'Schiff' });

    await expect(lyra.getByLabel('Typ')).toHaveValue('Schiff');
    await expect(lyra.getByRole('button', { name: 'Feld hinzufügen' })).toHaveCount(0);
    await expect(lyra.getByLabel('Feldname')).toHaveCount(0);
    await lyra.getByLabel('Heimathafen').fill('Sturmwacht');
    await save(lyra);

    const sheet = lyra.getByRole('region', { name: 'Steckbrief' });
    await expect(sheet).toContainText('Heimathafen');
    await expect(sheet).toContainText('Sturmwacht');
    await expect(readerOf(lyra).getByRole('heading', { name: 'Crew' })).toBeVisible();
  });

  test('Änderungen an der Vorlage erreichen bestehende Seiten, und die Werte bleiben', async ({
    browser,
  }, testInfo) => {
    const { lyra, wikiUrl } = await aTable(browser, testInfo);
    await createWikiPage(lyra, wikiUrl, { title: 'Odalric', template: 'NPC' });
    await lyra.getByLabel('Volk').fill('Halbelf');
    await lyra.getByLabel('Beruf').fill('Schmuggler');
    await save(lyra);
    const pageUrl = lyra.url();

    await lyra.goto(`${wikiUrl}/templates`);
    await lyra.getByRole('link', { name: /NPC/ }).click();
    await lyra.getByLabel('Feldname').first().fill('Spezies');
    await lyra.getByRole('button', { name: 'Feld Beruf entfernen' }).click();
    await lyra.getByRole('button', { name: 'Speichern' }).click();
    await expect(lyra.getByRole('status').filter({ hasText: 'Gespeichert' })).toBeVisible();

    await lyra.goto(pageUrl);
    const sheet = lyra.getByRole('region', { name: 'Steckbrief' });
    await expect(sheet).toContainText('Spezies');
    await expect(sheet).toContainText('Halbelf');
    await expect(sheet).not.toContainText('Schmuggler');
  });

  test('ein Bild gehört zum Steckbrief und bleibt so verborgen wie seine Seite', async ({ browser }, testInfo) => {
    const { gm, lyra, wikiUrl } = await aTable(browser, testInfo);
    const editUrl = await createWikiPage(lyra, wikiUrl, { title: 'Karte', visibility: 'Privat' });
    await lyra.getByLabel('Bild hochladen').setInputFiles(PORTRAIT);
    await expect(lyra.getByRole('img', { name: 'Karte' })).toBeVisible();
    await expect(lyra.getByRole('button', { name: 'Bild entfernen' })).toBeVisible();

    await lyra.goto(editUrl.replace(/\/edit$/, ''));
    const image = lyra.getByRole('img', { name: 'Karte' });
    await expect(image).toBeVisible();
    const src = await image.getAttribute('src');
    expect((await lyra.request.get(src ?? '')).status()).toBe(200);
    expect((await gm.request.get(src ?? '')).status()).toBe(404);
  });

  test('der Baum gruppiert nach Typ, beginnt eingeklappt und klappt den Weg zur offenen Seite auf', async ({
    browser,
  }, testInfo) => {
    const { gm, wikiUrl } = await aTable(browser, testInfo);
    await createWikiPage(gm, wikiUrl, { title: 'Aravor', template: 'Ort' });
    await createWikiPage(gm, wikiUrl, { title: 'Sturmwacht', template: 'Ort' });
    await gm.getByLabel('Übergeordnet').selectOption({ label: 'Aravor' });
    await save(gm);
    const sturmwachtUrl = gm.url();
    await gm.goto(wikiUrl);
    const tree = await openTree(gm);
    const group = tree.getByRole('button', { name: 'Ort', exact: true });

    await expect(group).toHaveAttribute('aria-expanded', 'false');
    await expect(tree.getByRole('link', { name: 'Aravor' })).toHaveCount(0);
    await group.click();
    await tree.getByRole('button', { name: 'Aravor', exact: true }).click();
    await expect(tree.getByRole('listitem').filter({ hasText: 'Aravor' })).toContainText('Sturmwacht');

    await gm.goto(sturmwachtUrl);
    await expect((await openTree(gm)).getByRole('link', { name: 'Sturmwacht' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('wer liest, sieht Gespeichertes von selbst; wer schreibt, wird vor dem Überschreiben gewarnt', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, morn, wikiUrl } = await aTable(browser, testInfo);
    const pageUrl = (await createWikiPage(gm, wikiUrl, { title: 'Hafen' })).replace(/\/edit$/, '');
    await writeSource(gm, 'Erste Fassung');
    await morn.goto(pageUrl);
    await expect(readerOf(morn)).toContainText('Erste Fassung');
    await lyra.goto(pageUrl);
    await openEditor(lyra);
    await lyra.getByRole('button', { name: 'Quelltext' }).click();
    await editorOf(lyra).click();
    await lyra.keyboard.press('ControlOrMeta+a');
    await lyra.keyboard.insertText('Fassung von Lyra');

    await writeSource(gm, 'Fassung der Spielleitung');

    await expect(readerOf(morn)).toContainText('Fassung der Spielleitung', { timeout: 20_000 });
    const warning = lyra.getByText('Jemand anderes hat die Seite inzwischen geändert.');
    await expect(warning).toBeVisible({ timeout: 20_000 });
    await expect(editorOf(lyra)).toContainText('Fassung von Lyra');

    await lyra.getByRole('button', { name: 'Meine Fassung speichern' }).click();
    await expect(lyra.getByRole('link', { name: 'Bearbeiten' })).toBeVisible();
    await expect(readerOf(gm)).toContainText('Fassung von Lyra', { timeout: 20_000 });
  });

  test('wer über „Zurück“ zu einer Seite kommt, sieht, was inzwischen gespeichert wurde', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, wikiUrl } = await aTable(browser, testInfo);
    const pageUrl = (await createWikiPage(gm, wikiUrl, { title: 'Hafen' })).replace(/\/edit$/, '');
    await writeSource(gm, 'Erste Fassung');
    await lyra.goto(pageUrl);
    await expect(readerOf(lyra)).toContainText('Erste Fassung');
    await lyra.getByRole('banner').getByRole('link').first().click();
    await expect(lyra).toHaveURL('/');
    await writeSource(gm, 'Zweite Fassung');
    // Die Meldung kommt ohne Kampf nach bis zu 5 s; sie soll eintreffen, solange Lyra woanders ist.
    await lyra.waitForTimeout(7000);

    await lyra.goBack();

    await expect(readerOf(lyra)).toContainText('Zweite Fassung', { timeout: 20_000 });
  });
});
