import { expect, type Locator, type Page, test } from '@playwright/test';
import { setEffects } from './database';
import { aUser, createHighElfWizard, registerViaPage, type TestUser } from './support';

function card(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Charakterkarte' });
}

function badges(page: Page): Locator {
  return card(page).getByRole('group', { name: 'Aktive Effekte' });
}

const BLESS = {
  id: 'segnen',
  name: 'Segnen',
  source: 'spell',
  changes: [
    { kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' },
    { kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 },
  ],
  duration: { kind: 'rounds', remaining: 8, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' },
  concentrationOf: 'elaria',
  casterName: 'Marik',
};

const POISONED = {
  id: 'gift',
  name: 'Vergiftet',
  source: 'condition',
  condition: 'poisoned',
  changes: [],
  duration: { kind: 'untilRemoved' },
};

const aToggle = (id: string) => ({
  id,
  name: `Schalter ${id}`,
  source: 'feature',
  changes: [],
  duration: { kind: 'untilRemoved' },
});

test.describe('Wirkungen auf der Karte', () => {
  let user: TestUser;

  test.beforeEach(async ({ page }, testInfo) => {
    user = aUser(testInfo, 'Tamsin');
    await registerViaPage(page, user);
    await createHighElfWizard(page, 'Elaria');
  });

  test('Given eine Wirkung auf dem Bogen, When das Zeichen geöffnet und beendet wird, Then sind Einzelheiten da und danach ist sie weg', async ({
    page,
  }) => {
    await setEffects(user, [BLESS]);
    await page.reload();
    const badge = badges(page).getByRole('button', { name: 'Segnen öffnen' });
    await expect(badge).toHaveCSS('cursor', 'pointer');
    await expect(card(page).getByText('durch Wirkung verändert')).toHaveCount(1);

    await badge.click();

    const details = page.getByRole('dialog');
    await expect(details.getByText('8 von 10 Rd.')).toBeVisible();
    await expect(details.getByText('von Marik · hält mit Konzentration')).toBeVisible();
    await expect(details.getByText('+1W4 auf Angriffswürfe')).toBeVisible();

    await details.getByRole('button', { name: 'Beenden' }).click();

    await expect(badge).toBeHidden();
    await expect(card(page).getByText('durch Wirkung verändert')).toHaveCount(0);
  });

  test('Given ein Zustand, When die Karte erscheint, Then steht er als Zeichen am Bild statt in der Textzeile', async ({
    page,
  }) => {
    await setEffects(user, [POISONED]);
    await page.reload();

    await expect(badges(page).getByRole('button', { name: 'Vergiftet öffnen' })).toBeVisible();
    await expect(card(page).getByText('Vergiftet', { exact: true })).toHaveCount(0);
  });

  test('Given sieben Wirkungen, When die Karte erscheint, Then stehen fünf am Bild und der Rest als Zahl', async ({
    page,
  }) => {
    await setEffects(user, ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map(aToggle));
    await page.reload();

    await expect(badges(page).getByRole('button')).toHaveCount(5);
    await expect(badges(page).getByRole('link', { name: '+2' })).toBeVisible();
  });
});
