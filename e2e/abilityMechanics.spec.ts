import { expect, type Locator, type Page, test } from '@playwright/test';
import { setFirstClassLevel, setFirstClassSubclass } from './database';
import { aUser, createHighElfWizard, learnStartingSpells, registerViaPage, type TestUser } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

const next = (page: Page, step: string) => page.getByRole('button', { name: `Weiter: ${step}` }).click();

/** Ein Hochelf nach 2014 mit Tempeldiener und Standardreihe, ohne Zauber; bleibt im Schritt Übungen stehen. */
async function startHighElf(page: Page, character: { readonly className: string; readonly skills: readonly string[] }) {
  await page.goto('/characters/new');
  await next(page, 'Volk/Spezies');
  await page.getByRole('button', { name: /^Elf/ }).click();
  await page.getByRole('button', { name: /^Hochelf/ }).click();
  await next(page, 'Klasse');
  await page.getByRole('button', { name: new RegExp(`^${character.className}`) }).click();
  await next(page, 'Hintergrund');
  await page.getByRole('button', { name: /^Tempeldiener/ }).click();
  await next(page, 'Attribute');
  await page.getByRole('button', { name: 'Standardreihe' }).click();
  await next(page, 'Übungen');
  for (const skill of character.skills) {
    await page.getByRole('checkbox', { name: skill, exact: true }).first().click();
  }
}

async function finish(page: Page, name: string): Promise<void> {
  await next(page, 'Abschluss');
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Charakter anlegen' }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}

test.describe('Mechanik der Fähigkeiten', () => {
  let user: TestUser;

  test.beforeEach(async ({ page }, testInfo) => {
    user = aUser(testInfo, 'Mira');
    await registerViaPage(page, user);
  });

  test('Given eine Hochelfe, When ihr Bogen erscheint, Then stehen Dunkelsicht auf der Karte und Feenblut als Hinweis', async ({
    page,
  }) => {
    await createHighElfWizard(page, 'Elaria');

    await expect(card(page).getByRole('definition').filter({ hasText: 'Dunkelsicht' })).toHaveText('Dunkelsicht 18 m');
    await expect(page.getByText('Vorteil gegen Bezauberung')).toBeVisible();
  });

  test('Given ein Barbar, When er den Kampfrausch auslöst, Then trägt er das Zeichen und ist gegen Waffenschaden resistent', async ({
    page,
  }) => {
    await startHighElf(page, { className: 'Barbar', skills: ['Athletik', 'Einschüchtern'] });
    await finish(page, 'Brann');
    await page.getByRole('navigation', { name: 'Bereiche des Bogens' }).getByRole('link', { name: 'Merkmale' }).click();

    await page.getByRole('button', { name: 'Auslösen' }).click();
    const dialog = page.getByRole('dialog', { name: 'Kampfrausch' });
    await dialog.getByRole('button', { name: 'Auslösen' }).click();

    await expect(dialog).toBeHidden();
    await expect(
      card(page).getByRole('group', { name: 'Aktive Effekte' }).getByRole('button', { name: 'Kampfrausch öffnen' }),
    ).toBeVisible();
    await expect(card(page).getByRole('definition').filter({ hasText: 'Wucht' })).toHaveText('Wucht, Stich, Hieb');
  });

  test('Given ein verletzter Kleriker des Lebens, When er Leben erhalten auf sich auslöst, Then endet die Heilung bei der Hälfte', async ({
    page,
  }) => {
    await startHighElf(page, { className: 'Kleriker', skills: ['Heilkunde', 'Geschichte'] });
    await next(page, 'Zauber');
    await learnStartingSpells(page, { cantrips: ['Licht', 'Heilige Flamme', 'Thaumaturgie'], firstGrade: [] });
    await finish(page, 'Alma');
    await setFirstClassLevel(user, 2);
    await setFirstClassSubclass(user, 'Domäne des Lebens');
    await page.goto(`${new URL(page.url()).pathname}?reiter=merkmale`);
    const hitPoints = card(page).getByRole('progressbar', { name: 'Trefferpunkte' });
    const current = Number(await hitPoints.getAttribute('aria-valuenow'));
    const half = Math.floor(Number(await hitPoints.getAttribute('aria-valuemax')) / 2);
    await card(page)
      .getByLabel('Betrag')
      .fill(String(current - 1));
    await card(page).getByRole('button', { name: 'Schaden', exact: true }).click();
    await expect(hitPoints).toHaveAttribute('aria-valuenow', '1');

    await page.getByRole('button', { name: 'Auslösen' }).click();
    const dialog = page.getByRole('dialog', { name: /Leben erhalten/ });
    await expect(dialog.getByText('0 von 10 TP')).toBeVisible();
    await dialog.getByRole('textbox', { name: /Alma/ }).fill('11');
    await expect(dialog.getByRole('button', { name: 'Auslösen' })).toBeDisabled();
    await dialog.getByRole('textbox', { name: /Alma/ }).fill('10');
    await dialog.getByRole('button', { name: 'Auslösen' }).click();

    await expect(dialog).toBeHidden();
    await expect(hitPoints).toHaveAttribute('aria-valuenow', String(half));
  });

  test('Given ein Schurke bei der Expertise, When „Auch andere“ angehakt wird, Then steht auch eine ungeübte Fertigkeit zur Wahl', async ({
    page,
  }) => {
    await startHighElf(page, {
      className: 'Schurke',
      skills: ['Akrobatik', 'Heimlichkeit', 'Täuschen', 'Fingerfertigkeit'],
    });
    const expertise = page.getByRole('region', { name: 'Expertise' });
    await expect(expertise.getByRole('checkbox', { name: 'Heilkunde' })).toBeHidden();

    await expertise.getByRole('checkbox', { name: 'Auch andere' }).check();

    await expect(expertise.getByRole('checkbox', { name: 'Heilkunde' })).toBeVisible();
  });
});
