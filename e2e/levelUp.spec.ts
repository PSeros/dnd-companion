import { expect, type Locator, type Page, test } from '@playwright/test';
import { addFeat, setFirstClassLevel, setFirstClassSubclass } from './database';
import { aUser, createHighElfWizard, editCharacter, registerViaPage, type TestUser } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function summary(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Vorher und nachher' });
}

async function startLevelUp(page: Page): Promise<void> {
  await card(page).getByRole('link', { name: 'Aufsteigen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Klasse' })).toBeVisible();
}

/** Magier 1 → 2: Unterklasse und zwei Zauber fürs Zauberbuch, Trefferpunkte als fester Wert */
async function levelUpToWizard2(page: Page): Promise<void> {
  await startLevelUp(page);
  await chooseWizard2(page);
}

async function chooseWizard2(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Weiter: Unterklasse' }).click();
  await page.getByRole('button', { name: /^Schule der Hervorrufungsmagie/ }).click();
  await page.getByRole('button', { name: 'Weiter: Zauber' }).click();
  await page.getByRole('tab', { name: '1. Grad' }).click();
  for (const name of ['Magisches Geschoss', 'Magie entdecken']) {
    await page.getByRole('button', { name: `${name} lernen` }).click();
  }
  await summary(page).getByRole('button', { name: 'Aufsteigen' }).click();
  await expect(card(page).getByText('Hochelf · Magier 2')).toBeVisible();
}

test.describe('Stufenaufstieg', () => {
  let user: TestUser;

  test.beforeEach(async ({ page }, testInfo) => {
    user = aUser(testInfo, 'Lio');
    await registerViaPage(page, user);
    await createHighElfWizard(page, 'Elaria');
  });

  test('Given einen Magier der Stufe 3, When er Talente wählt, Then bietet nur ein Halbtalent seine Attribute an', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 3);
    await page.reload();
    await startLevelUp(page);
    await page.getByRole('button', { name: /^3 Talent/ }).click();
    const feats = page.getByRole('list', { name: 'Talent' });
    const abilities = page.getByRole('region', { name: 'Attribute' });

    await feats.getByRole('button', { name: /^Probetalent/ }).click();
    await expect(abilities.getByRole('button')).toHaveText([/^Stärke/, /^Geschicklichkeit/]);
    await feats.getByRole('button', { name: /^Ringer/ }).click();

    await expect(abilities).toBeHidden();
  });

  test('Given ein Magier mit Charisma 8, When er ein Talent wählt, das Charisma 13 verlangt, Then ist es gewählt und verweist auf die SL', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 3);
    await page.reload();
    await startLevelUp(page);
    await page.getByRole('button', { name: /^3 Talent/ }).click();
    const feat = page.getByRole('list', { name: 'Talent' }).getByRole('button', { name: /^Probetalent/ });

    await feat.click();

    await expect(feat).toHaveAttribute('aria-pressed', 'true');
    await expect(feat).toContainText('braucht CHA 13 · mit SL absprechen');
  });

  test('Given ein Magier mit einem Talent mit Zauberwahl, When beim Bearbeiten Klerikerliste und Zauber gewählt werden, Then stehen sie mit eigenem SG im Reiter Zauber', async ({
    page,
  }) => {
    await setFirstClassLevel(user, 2);
    await setFirstClassSubclass(user, 'Schule der Hervorrufungsmagie');
    await addFeat(user, { id: '2014:probezauberer', name: 'Probezauberer' });
    await page.reload();

    await editCharacter(page);
    const steps = page.getByRole('navigation', { name: 'Schritte' });
    await steps.getByRole('button', { name: /Klasse/ }).click();
    const choice = page.getByRole('region', { name: 'Probezauberer' });
    await choice.getByRole('radio', { name: 'Kleriker' }).click();
    for (const name of ['Heilige Flamme', 'Thaumaturgie', 'Segnen']) {
      await choice.getByRole('checkbox', { name, exact: true }).click();
    }
    await expect(choice).toContainText('4 / 4');
    await steps.getByRole('button', { name: /Abschluss/ }).click();
    await page.getByRole('button', { name: 'Änderungen speichern' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Elaria' })).toBeVisible();
    await page.getByRole('link', { name: 'Zauber', exact: true }).click();

    await expect(page.getByRole('heading', { name: /^Probezauberer \(Kleriker\)/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Segnen Konzentration/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Segnen: 1 abhaken' })).toBeVisible();
  });

  test('Given einen Magier der Stufe 1, When er mit Unterklasse und Zaubern aufsteigt, Then hat er 12 TP und beides im Bogen', async ({
    page,
  }) => {
    await startLevelUp(page);
    await expect(summary(page).getByText('7 →')).toBeVisible();

    await chooseWizard2(page);

    await expect(card(page).getByRole('progressbar', { name: 'Trefferpunkte' })).toHaveAttribute('aria-valuenow', '12');
    await page.getByRole('link', { name: 'Zauber', exact: true }).click();
    await expect(page.getByRole('button', { name: /^Magisches Geschoss/ })).toBeVisible();
    await page.getByRole('link', { name: 'Merkmale', exact: true }).click();
    await expect(page.getByText('Gelehrter der Hervorrufungsmagie')).toBeVisible();
  });

  test('Given Charisma 8, When eine weitere Klasse gewählt wird, Then ist der Paladin gesperrt und der Kämpfer kommt dazu', async ({
    page,
  }) => {
    await startLevelUp(page);
    await expect(page.getByRole('button', { name: /^Paladin/ })).toBeDisabled();
    await expect(page.getByRole('button', { name: /^Paladin/ })).toContainText('braucht CHA 13');

    await page.getByRole('button', { name: /^Kämpfer/ }).click();
    await page.getByRole('button', { name: 'Weiter: Klassenoptionen' }).click();
    await page.getByRole('checkbox', { name: 'Verteidigung' }).click();
    await summary(page).getByRole('button', { name: 'Aufsteigen' }).click();

    await expect(card(page).getByText('Hochelf · Magier 1 / Kämpfer 1')).toBeVisible();
    await expect(card(page).getByRole('progressbar', { name: 'Trefferpunkte' })).toHaveAttribute('aria-valuenow', '14');
  });

  test('Given einen Magier der Stufe 2, When die Stufe beim Bearbeiten zurückgenommen und umbenannt wird, Then ist er wieder Stufe 1', async ({
    page,
  }) => {
    await levelUpToWizard2(page);

    await editCharacter(page);
    await page
      .getByRole('navigation', { name: 'Schritte' })
      .getByRole('button', { name: /Klasse/ })
      .click();
    await page.getByRole('button', { name: 'Stufe zurücknehmen' }).click();
    await page
      .getByRole('navigation', { name: 'Schritte' })
      .getByRole('button', { name: /Abschluss/ })
      .click();
    await page.getByLabel('Name', { exact: true }).fill('Elaria Sternwind');
    await page.getByRole('button', { name: 'Änderungen speichern' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Elaria Sternwind' })).toBeVisible();
    await expect(card(page).getByText('Hochelf · Magier 1')).toBeVisible();
    await expect(card(page).getByRole('progressbar', { name: 'Trefferpunkte' })).toHaveAttribute('aria-valuenow', '7');
  });
});
