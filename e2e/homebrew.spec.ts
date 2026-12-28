import { expect, type Locator, type Page, test } from '@playwright/test';
import { addFeat, addPreparedSpell } from './database';
import { aUser, createCampaign, createHighElfWizard, register, registerViaPage, type TestUser } from './support';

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

  test('Given eine eigene Volksfähigkeit, When sie angelegt wird, Then steht sie als Homebrew im Kompendium', async ({
    page,
  }, testInfo) => {
    await registerViaPage(page, aUser(testInfo, 'Fee'));
    await page.goto('/homebrew/new?art=feature');
    await page.getByRole('textbox', { name: 'Name' }).fill('Sternenblick');
    await page.getByRole('combobox', { name: 'Art' }).click();
    await page.getByRole('option', { name: 'Volks-/Speziesmerkmal' }).click();
    await page.getByRole('textbox', { name: 'Herkunft' }).fill('Sternenkind');
    await page.getByRole('textbox', { name: 'Beschreibung' }).fill('Du siehst im Sternenlicht.');

    await page.getByRole('button', { name: 'Anlegen' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Sternenblick' })).toBeVisible();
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

function armorClassOnCard(page: Page): Locator {
  return page
    .getByRole('complementary', { name: 'Charakterkarte' })
    .locator('dl > div', { has: page.getByText('Rüstungsklasse', { exact: true }) })
    .locator('dd');
}

/** Die Kennung im Kompendium: Name plus die ersten acht Zeichen der Eintrags-ID aus der Adresse */
function homebrewIdOf(page: Page, slug: string): string {
  const entryId = new URL(page.url()).pathname.split('/').at(-1) ?? '';
  return `homebrew:${slug}-${entryId.slice(0, 8)}`;
}

/** Fügt im Baustein die Rüstungsklasse um diesen Betrag hinzu (die erste Art im Werte-Editor). */
async function addArmorClass(block: Locator, amount: string): Promise<void> {
  await block.getByLabel('Zahl').fill(amount);
  await block.getByRole('button', { name: 'Wirkung hinzufügen' }).click();
}

test.describe('Homebrew mit Mechanik', () => {
  let user: TestUser;

  test.beforeEach(async ({ page }, testInfo) => {
    user = aUser(testInfo, 'Tamsin');
    await registerViaPage(page, user);
  });

  test('Given ein Homebrew-Zauber mit RK +2 beim Wirken, When Elaria ihn auf sich wirkt, Then steigt ihre RK', async ({
    page,
  }) => {
    await page.goto('/homebrew/new?art=spell');
    await page.getByRole('textbox', { name: 'Name' }).fill('Schutzrunen');
    await page.getByRole('textbox', { name: 'Reichweite' }).fill('9 m');
    await page.getByRole('textbox', { name: 'Beschreibung' }).fill('Runen schützen.');
    await page.getByRole('button', { name: 'Wirkung', exact: true }).click();
    await addArmorClass(page.getByRole('region', { name: 'Beim Wirken: Wirkung' }), '2');
    await expect(page.getByRole('complementary', { name: 'Vorschau' })).toContainText('Rüstungsklasse +2');
    await page.getByRole('button', { name: 'Anlegen' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Schutzrunen' })).toBeVisible();
    const spellId = homebrewIdOf(page, 'schutzrunen');
    await createHighElfWizard(page, 'Elaria');
    await addPreparedSpell(user, { id: spellId, name: 'Schutzrunen', level: 1, className: 'Magier' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page
      .getByRole('region', { name: '1. Grad' })
      .getByRole('listitem')
      .filter({ has: page.getByRole('button', { name: /^Schutzrunen/ }) });

    await row.getByRole('button', { name: 'Wirken' }).click();
    await page.getByRole('dialog', { name: 'Schutzrunen' }).getByRole('button', { name: 'Wirken' }).click();

    await expect(armorClassOnCard(page)).toHaveText(/^15/);
  });

  test('Given ein Homebrew-Talent mit RK, Anwendung und Übung, When Elaria es hat und auslöst, Then wirkt alles', async ({
    page,
  }) => {
    await page.goto('/homebrew/new?art=feature');
    await page.getByRole('textbox', { name: 'Name' }).fill('Eiserne Haut');
    await page.getByRole('textbox', { name: 'Beschreibung' }).fill('Hart wie Eisen.');
    for (const name of ['Passiv', 'Anwendungen', 'Wirkung', 'Gewährt']) {
      await page.getByRole('button', { name, exact: true }).click();
    }
    await addArmorClass(page.getByRole('region', { name: 'Passiv' }), '1');
    await page.getByRole('region', { name: 'Anwendungen' }).getByLabel('Wie oft').selectOption({ label: 'Feste Zahl' });
    await addArmorClass(page.getByRole('region', { name: 'Beim Auslösen: Wirkung' }), '2');
    await page.getByRole('region', { name: 'Gewährt' }).getByRole('button', { name: 'Konstitution' }).click();
    await page.getByRole('button', { name: 'Anlegen' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Eiserne Haut' })).toBeVisible();
    const featId = homebrewIdOf(page, 'eiserne-haut');
    await createHighElfWizard(page, 'Elaria');
    await addFeat(user, { id: featId, name: 'Eiserne Haut' });
    await page.goto(`${new URL(page.url()).pathname}?reiter=merkmale`);
    await expect(armorClassOnCard(page)).toHaveText('14');
    await expect(page.getByText('Gewährt Übung: Rettungswürfe (Konstitution)')).toBeVisible();

    await page.getByRole('button', { name: 'Auslösen' }).click();
    await page.getByRole('dialog', { name: 'Eiserne Haut' }).getByRole('button', { name: 'Auslösen' }).click();

    await expect(armorClassOnCard(page)).toHaveText(/^16/);
    await expect(page.getByRole('button', { name: 'Auslösen' })).toBeDisabled();
  });
});

test.describe('Homebrew-Kreaturen', () => {
  test('Given eine Kreatur nach Vorlage, an Vertrauten finden gebunden, When Elaria den Zauber wirkt, Then ruft sie sie', async ({
    page,
  }, testInfo) => {
    const user = aUser(testInfo, 'Tamsin');
    await registerViaPage(page, user);
    await page.goto('/homebrew');
    await page.getByRole('link', { name: 'Neue Kreatur' }).click();
    await page.getByRole('searchbox', { name: 'Vorlage' }).fill('Eulenbär');
    await page.getByRole('button', { name: /^Eulenbär/ }).click();
    const name = page.getByRole('region', { name: 'Grunddaten' }).getByRole('textbox', { name: 'Name' });
    await expect(name).toHaveValue('Eulenbär');
    await name.fill('Moorschreiter');
    await page.getByRole('textbox', { name: 'Stärke' }).fill('22');
    const preview = page.getByRole('complementary', { name: 'Wertekasten' });
    await expect(preview.getByRole('heading', { name: 'Moorschreiter' })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Klauen \+8/ })).toBeVisible();
    const bindings = page.getByRole('region', { name: 'Beschwören mit' });
    await bindings.getByLabel('Name').fill('Vertrauten finden');
    await bindings.getByRole('button', { name: 'Verbinden' }).click();
    await page.getByRole('button', { name: 'Anlegen' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Kreatur bearbeiten' })).toBeVisible();

    await page.goto('/compendium/monsters?quelle=homebrew');
    await page.getByRole('link', { name: 'Moorschreiter' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Moorschreiter' })).toBeVisible();

    await createHighElfWizard(page, 'Elaria');
    const spell = { id: '2014:vertrauten-finden', name: 'Vertrauten finden', level: 1, className: 'Magier' };
    await addPreparedSpell(user, spell);
    await page.goto(`${new URL(page.url()).pathname}?reiter=zauber`);
    const row = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Vertrauten finden/ }) });
    await row.getByRole('button', { name: 'Wirken' }).click();
    const dialog = page.getByRole('dialog', { name: 'Vertrauten finden' });
    await dialog.getByRole('button', { name: /^Moorschreiter/ }).click();
    await dialog.getByRole('button', { name: 'Wirken' }).click();

    await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Moorschreiter öffnen' }).first()).toBeVisible();
  });
});
