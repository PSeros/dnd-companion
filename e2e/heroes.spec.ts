import { type Browser, expect, type Page, test, type TestInfo } from '@playwright/test';
import { addPreparedSpell, setEffects } from './database';
import { aUser, createCampaign, createHighElfWizard, registerViaPage } from './support';

async function newPage(browser: Browser): Promise<Page> {
  return (await browser.newContext()).newPage();
}

/** Ein Link gilt standardmäßig einmal – jede Person bekommt ihren eigenen. */
async function inviteLink(gm: Page, campaignUrl: string): Promise<string> {
  await gm.goto(`${campaignUrl}/members`);
  await gm.getByRole('button', { name: 'Link erstellen' }).click();
  await expect(gm.getByTestId('invite-row').filter({ hasText: '0 von 1 genutzt' })).toHaveCount(1);
  return gm
    .getByTestId('invite-row')
    .filter({ hasText: '0 von 1 genutzt' })
    .getByRole('textbox', { name: 'Einladungslink' })
    .inputValue();
}

async function joinWith(page: Page, inviteUrl: string): Promise<void> {
  await page.goto(inviteUrl);
  await page.getByRole('button', { name: 'Beitreten' }).click();
  await expect(page.getByRole('link', { name: 'Helden' })).toBeVisible();
}

/** Mira leitet „Grabmal der Vernichtung“; Lyra bringt ihre Elaria mit Profil ein. */
async function aTableWithElaria(browser: Browser, testInfo: TestInfo) {
  const gm = await newPage(browser);
  const lyra = await newPage(browser);
  await registerViaPage(gm, aUser(testInfo, 'Mira'));
  await createCampaign(gm, { name: 'Grabmal der Vernichtung', edition: '2014' });
  const campaignUrl = gm.url();
  const lyraUser = aUser(testInfo, 'Lyra');
  await registerViaPage(lyra, lyraUser);
  await createHighElfWizard(lyra, 'Elaria');
  const sheetUrl = lyra.url();
  await joinWith(lyra, await inviteLink(gm, campaignUrl));
  await lyra.goto(`${sheetUrl}?reiter=profil`);
  await lyra.getByRole('button', { name: 'Einbringen' }).click();
  await expect(lyra.getByRole('link', { name: 'Grabmal der Vernichtung' }).first()).toBeVisible();
  await lyra.getByRole('textbox', { name: 'Öffentliches Profil' }).fill('Sammelt **seltsame** Federn.');
  await lyra.getByRole('button', { name: 'Profil speichern' }).click();
  await expect(lyra.getByText('Profil gespeichert.')).toBeVisible();
  return { gm, lyra, lyraUser, campaignUrl, sheetUrl };
}

/** Ohne Kampf fragt die Live-Verbindung alle 5 Sekunden; dazu kommt das Neuladen der Seite. */
const LIVE_TIMEOUT_MS = 15_000;

/** Wie `aTableWithElaria`, dazu Morn mit Marik im selben Abenteuer; Lyra hat Segnen vorbereitet und den Reiter offen. */
async function aTableWithElariaAndMarik(browser: Browser, testInfo: TestInfo) {
  const table = await aTableWithElaria(browser, testInfo);
  const { gm, lyra, lyraUser, campaignUrl, sheetUrl } = table;
  const morn = await newPage(browser);
  await registerViaPage(morn, aUser(testInfo, 'Morn'));
  await createHighElfWizard(morn, 'Marik');
  const marikUrl = morn.url();
  await joinWith(morn, await inviteLink(gm, campaignUrl));
  await morn.goto(`${marikUrl}?reiter=profil`);
  await morn.getByRole('button', { name: 'Einbringen' }).click();
  await expect(morn.getByRole('link', { name: 'Grabmal der Vernichtung' }).first()).toBeVisible();
  await addPreparedSpell(lyraUser, { id: '2014:segnen', name: 'Segnen', level: 1, className: 'Magier' });
  await lyra.goto(`${sheetUrl}?reiter=zauber`);
  const castDialogRow = () => lyra.getByRole('listitem').filter({ has: lyra.getByRole('button', { name: /^Segnen/ }) });
  return { ...table, morn, marikUrl, castDialogRow };
}

async function setHitPointRule(gm: Page, campaignUrl: string, rule: RegExp): Promise<void> {
  await gm.goto(`${campaignUrl}/rules`);
  await gm.getByRole('radio', { name: rule }).check();
  await gm.getByRole('button', { name: 'Speichern' }).click();
  await expect(gm.getByText('Gespeichert.')).toBeVisible();
}

test.describe('Helden im Abenteuer', () => {
  test('Given Elaria im Abenteuer, When ein Mitspieler die Helden öffnet, Then sieht er Volk, Klasse und Profil, aber nicht ihren Bogen', async ({
    browser,
  }, testInfo) => {
    const { gm, campaignUrl, sheetUrl } = await aTableWithElaria(browser, testInfo);
    const morn = await newPage(browser);
    await registerViaPage(morn, aUser(testInfo, 'Morn'));
    await joinWith(morn, await inviteLink(gm, campaignUrl));

    await morn.getByRole('link', { name: 'Helden' }).click();

    const card = morn.getByRole('listitem').filter({ hasText: 'Elaria' });
    await expect(card).toContainText('Hochelf · Magier 1');
    await expect(card).toContainText('Sammelt seltsame Federn.');
    await expect(card.getByRole('link', { name: 'Bogen öffnen' })).toHaveCount(0);
    expect((await morn.goto(sheetUrl))?.status()).toBe(404);
  });

  test('Given Elaria im Abenteuer, When die SL ihren Bogen öffnet, Then sieht sie ihn ganz, aber nur lesend', async ({
    browser,
  }, testInfo) => {
    const { gm } = await aTableWithElaria(browser, testInfo);
    await gm.getByRole('link', { name: 'Helden' }).click();

    await gm.getByRole('listitem').filter({ hasText: 'Elaria' }).getByRole('link', { name: 'Bogen öffnen' }).click();

    await expect(gm.getByText('Du siehst diesen Bogen als Spielleitung')).toBeVisible();
    await expect(gm.getByRole('heading', { level: 1, name: 'Elaria' })).toBeVisible();
    await expect(gm.getByText('Bild hochladen')).toHaveCount(0);
    await expect(gm.getByRole('link', { name: 'Einstellungen' })).toHaveCount(0);
    await gm.getByRole('link', { name: 'Notizen' }).click();
    await expect(gm.getByRole('button', { name: 'Notizen speichern' })).toHaveCount(0);
  });

  test('Given Elaria im Abenteuer, When ein Mitspieler ihr Profil öffnet, Then steht dort der Text mit Formatierung', async ({
    browser,
  }, testInfo) => {
    const { gm, campaignUrl } = await aTableWithElaria(browser, testInfo);
    const morn = await newPage(browser);
    await registerViaPage(morn, aUser(testInfo, 'Morn'));
    await joinWith(morn, await inviteLink(gm, campaignUrl));
    await morn.getByRole('link', { name: 'Helden' }).click();

    await morn.getByRole('link', { name: /^Elaria/ }).click();

    await expect(morn.getByRole('heading', { level: 2, name: 'Elaria' })).toBeVisible();
    await expect(morn.getByText('gespielt von Lyra')).toBeVisible();
    await expect(morn.locator('strong', { hasText: 'seltsame' })).toBeVisible();
  });

  test('Given ein Mitspieler, When er die Regeln direkt aufruft, Then landet er in der Übersicht ohne Eintrag „Regeln“', async ({
    browser,
  }, testInfo) => {
    const { gm, campaignUrl } = await aTableWithElaria(browser, testInfo);
    const morn = await newPage(browser);
    await registerViaPage(morn, aUser(testInfo, 'Morn'));
    await joinWith(morn, await inviteLink(gm, campaignUrl));

    await morn.goto(`${campaignUrl}/rules`);

    await expect(morn).toHaveURL(campaignUrl);
    await expect(morn.getByRole('link', { name: 'Regeln', exact: true })).toHaveCount(0);
  });

  test('Given Elaria mit 2 von 7 TP, When ein Mitspieler die Helden öffnet, Then sieht er nur den Zustand, bis die SL genaue Werte erlaubt', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTableWithElaria(browser, testInfo);
    await lyra.goto(sheetUrl);
    const sheetCard = lyra.getByRole('complementary', { name: 'Charakterkarte' });
    await sheetCard.getByLabel('Betrag').fill('5');
    await sheetCard.getByRole('button', { name: 'Schaden', exact: true }).click();
    await expect(sheetCard.getByRole('progressbar', { name: 'Trefferpunkte' })).toHaveAttribute('aria-valuenow', '2');
    const morn = await newPage(browser);
    await registerViaPage(morn, aUser(testInfo, 'Morn'));
    await joinWith(morn, await inviteLink(gm, campaignUrl));

    await morn.getByRole('link', { name: 'Helden' }).click();
    const card = morn.getByRole('listitem').filter({ hasText: 'Elaria' });
    await expect(card.getByRole('img', { name: 'Zustand: schwer verletzt' })).toBeVisible();
    await expect(card).not.toContainText('2 / 7');

    await setHitPointRule(gm, campaignUrl, /Genaue Werte/);
    await morn.reload();
    await expect(card).toContainText('2 / 7');
  });

  test('Given die SL erlaubt nichts und Elaria liegt am Boden, When ein Mitspieler die Helden öffnet, Then verrät die Karte nichts', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, sheetUrl } = await aTableWithElaria(browser, testInfo);
    await lyra.goto(sheetUrl);
    const sheetCard = lyra.getByRole('complementary', { name: 'Charakterkarte' });
    await sheetCard.getByLabel('Betrag').fill('7');
    await sheetCard.getByRole('button', { name: 'Schaden', exact: true }).click();
    await expect(sheetCard.getByRole('progressbar', { name: 'Trefferpunkte' })).toHaveAttribute('aria-valuenow', '0');
    await setHitPointRule(gm, campaignUrl, /^Nichts/);
    const morn = await newPage(browser);
    await registerViaPage(morn, aUser(testInfo, 'Morn'));
    await joinWith(morn, await inviteLink(gm, campaignUrl));

    await morn.getByRole('link', { name: 'Helden' }).click();

    const card = morn.getByRole('listitem').filter({ hasText: 'Elaria' });
    await expect(card).toContainText('Hochelf · Magier 1');
    await expect(card.getByRole('img', { name: /^Zustand/ })).toHaveCount(0);
    await expect(card.locator('svg.lucide-skull')).toHaveCount(0);
    await expect(card).not.toContainText('0 / 7');
  });

  test('Given Elaria und Marik im Abenteuer, When Lyra Segnen wirken will, Then steht Marik nach der Abenteuer-Regel in der Zielliste', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, campaignUrl, castDialogRow } = await aTableWithElariaAndMarik(browser, testInfo);

    await castDialogRow().getByRole('button', { name: 'Wirken' }).click();

    const dialog = lyra.getByRole('dialog', { name: 'Segnen' });
    await expect(dialog.getByRole('button', { name: /Elaria/ })).toContainText('7 / 7');
    await expect(dialog.getByRole('button', { name: /Marik/ })).toBeVisible();
    await expect(dialog.getByRole('button', { name: /Marik/ })).not.toContainText('7 / 7');

    await setHitPointRule(gm, campaignUrl, /Genaue Werte/);
    await lyra.reload();
    await castDialogRow().getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog.getByRole('button', { name: /Marik/ })).toContainText('7 / 7');
  });

  test('Given Marik hat seinen Bogen offen, When Lyra Segnen auf ihn wirkt, Then erfährt er es sofort und die Wirkung endet mit ihrer Konzentration', async ({
    browser,
  }, testInfo) => {
    test.slow();
    const { lyra, morn, marikUrl, castDialogRow } = await aTableWithElariaAndMarik(browser, testInfo);
    await morn.goto(marikUrl);
    const dialog = lyra.getByRole('dialog', { name: 'Segnen' });
    const castOnMarik = async () => {
      await castDialogRow().getByRole('button', { name: 'Wirken' }).click();
      await dialog.getByRole('button', { name: /Marik/ }).click();
      await dialog.getByRole('button', { name: 'Wirken' }).click();
      await expect(dialog).toBeHidden();
    };
    const badge = morn
      .getByRole('complementary', { name: 'Charakterkarte' })
      .getByRole('button', { name: 'Segnen öffnen' });

    await castOnMarik();

    const notice = morn.getByRole('status').filter({ hasText: 'Elaria wirkt Segnen auf dich' });
    await expect(notice).toBeVisible({ timeout: LIVE_TIMEOUT_MS });
    await expect(badge).toBeVisible();

    await notice.getByRole('button', { name: 'Entfernen' }).click();
    await expect(badge).toBeHidden();

    await castOnMarik();
    await expect(badge).toBeVisible({ timeout: LIVE_TIMEOUT_MS });

    await lyra
      .getByRole('complementary', { name: 'Charakterkarte' })
      .getByRole('button', { name: 'Konzentration beenden' })
      .click();
    await expect(badge).toBeHidden({ timeout: LIVE_TIMEOUT_MS });
  });

  test('Given Segnen mit noch 8 Runden auf Elaria, When die SL 1 Minute einträgt, Then ist es von ihrem Bogen verschwunden', async ({
    browser,
  }, testInfo) => {
    const { gm, lyra, lyraUser, campaignUrl, sheetUrl } = await aTableWithElaria(browser, testInfo);
    await setEffects(lyraUser, [
      {
        id: 'segnen',
        name: 'Segnen',
        source: 'spell',
        changes: [],
        duration: { kind: 'rounds', remaining: 8, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' },
      },
    ]);
    await lyra.goto(sheetUrl);
    const badge = lyra
      .getByRole('complementary', { name: 'Charakterkarte' })
      .getByRole('button', { name: 'Segnen öffnen' });
    await expect(badge).toBeVisible();

    await gm.goto(`${campaignUrl}/heroes`);
    await gm.getByRole('button', { name: 'Zeit vergeht' }).click();
    const dialog = gm.getByRole('dialog', { name: 'Zeit vergeht' });
    await dialog.getByLabel('Wie lange').fill('1');
    await dialog.getByLabel('Einheit').selectOption({ label: 'Minuten' });
    await dialog.getByRole('button', { name: 'Eintragen' }).click();
    await expect(dialog.getByText('Eingetragen')).toBeVisible();

    await expect(badge).toBeHidden({ timeout: LIVE_TIMEOUT_MS });
  });
});
