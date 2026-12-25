import { readFile } from 'node:fs/promises';
import { expect, type Page, test, type TestInfo } from '@playwright/test';
import { aUser, createCampaign, registerViaPage } from './support';

/** Vier Goblins aus dem Bestiarium und zwei eigene Priester im Format von CLASH!, wie ChatGPT sie schreibt */
const AMBUSH = JSON.stringify({
  name: 'Überfall am Hohlweg',
  foes: [
    { monster: 'Goblin', count: 4 },
    {
      count: 2,
      custom: {
        unitName: 'Evil Cleric',
        unitType: 'Humanoid',
        unitSize: 'Small ',
        maxHP: 18,
        armorClass: 15,
        challengeRating: '0.25',
        standardActions: [
          {
            name: 'Bite',
            desc: 'Melee Weapon Attack  +3  to hit, reach 5 ft., one target. 4  (1d6 + 1)  piercing damage.',
          },
        ],
      },
    },
  ],
});

/** Mira leitet ein Abenteuer nach den Regeln von 2014 und steht auf „Gespeicherte Kämpfe“. */
async function savedFights(page: Page, testInfo: TestInfo): Promise<void> {
  await registerViaPage(page, aUser(testInfo, 'Mira'));
  await createCampaign(page, { name: 'Hohlweg', edition: '2014' });
  await page.goto(`${page.url()}/combat`);
}

async function paste(page: Page, json: string) {
  await page.getByRole('button', { name: 'Importieren' }).click();
  const dialog = page.getByRole('dialog', { name: 'Kampf importieren' });
  await dialog.getByRole('textbox', { name: 'JSON' }).fill(json);
  return dialog;
}

test.describe('Kampf importieren', () => {
  test('Given eine Kampf-Datei, When die Spielleitung sie prüft und anlegt, Then steht der Kampf mit allen Gegnern bereit', async ({
    page,
  }, testInfo) => {
    await savedFights(page, testInfo);
    const dialog = await paste(page, AMBUSH);
    await expect(dialog.getByRole('list', { name: 'Vorschau' }).getByText('4 (1W6+1) Stich')).toBeVisible();

    await dialog.getByRole('button', { name: 'Kampf anlegen' }).click();

    await expect(page.getByRole('textbox', { name: 'Name des Kampfes' })).toHaveValue('Überfall am Hohlweg');
    await expect(page.getByLabel('Anzahl Goblin')).toHaveText('4');
    await expect(page.getByLabel('Anzahl Evil Cleric')).toHaveText('2');
  });

  test('Given einen Gegner, den das Bestiarium nicht kennt, When eingefügt, Then nennt die Vorschau ihn und sperrt das Anlegen', async ({
    page,
  }, testInfo) => {
    await savedFights(page, testInfo);

    const dialog = await paste(page, JSON.stringify({ foes: [{ monster: 'Goblin' }, { monster: 'Owlbear' }] }));

    await expect(dialog.getByRole('listitem').filter({ hasText: 'Owlbear' })).toContainText('Nicht im Bestiarium');
    await expect(dialog.getByRole('button', { name: 'Kampf anlegen' })).toBeDisabled();
  });

  test('Given einen laufenden Kampf, When die SL einen eigenen Wertekasten einfügt, Then kämpft er mit', async ({
    page,
  }, testInfo) => {
    await savedFights(page, testInfo);
    await (await paste(page, AMBUSH)).getByRole('button', { name: 'Kampf anlegen' }).click();
    await page.getByRole('button', { name: 'Überfall am Hohlweg abrufen' }).click();
    await expect(page.getByRole('button', { name: 'Kampf beenden' })).toBeVisible();
    await page.getByRole('button', { name: 'Initiative würfeln', exact: true }).click();
    await page.getByRole('button', { name: 'Kampf starten' }).click();
    await page.getByRole('button', { name: 'Hinzufügen', exact: true }).click();
    await page.getByRole('button', { name: 'Importieren' }).click();
    const dialog = page.getByRole('dialog', { name: 'Gegner importieren' });
    await dialog
      .getByRole('textbox', { name: 'JSON' })
      .fill(JSON.stringify({ unitName: 'Moorhexe', maxHP: 40, armorClass: 14 }));

    await dialog.getByRole('button', { name: 'Hinzufügen', exact: true }).click();

    await expect(dialog).toHaveCount(0);
    await page.getByRole('button', { name: 'Fertig' }).click();
    await expect(page.getByRole('textbox', { name: 'Initiative von Moorhexe' })).toBeVisible();
  });

  test('Given einen importierten Kampf, When exportiert, Then lässt sich die Datei wieder einlesen', async ({
    page,
  }, testInfo) => {
    await savedFights(page, testInfo);
    const listUrl = page.url();
    await (await paste(page, AMBUSH)).getByRole('button', { name: 'Kampf anlegen' }).click();
    await expect(page.getByLabel('Anzahl Goblin')).toHaveText('4');
    await page.goto(listUrl);
    const downloading = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Überfall am Hohlweg als JSON exportieren' }).click();
    const file = await readFile(await (await downloading).path(), 'utf8');

    const dialog = await paste(page, file);

    await expect(dialog.getByRole('textbox', { name: 'Name des Kampfes' })).toHaveValue('Überfall am Hohlweg');
    await expect(dialog.getByRole('listitem').filter({ hasText: 'Evil Cleric' })).toContainText('Eigener Wertekasten');
    await expect(dialog.getByRole('listitem').filter({ hasText: 'Goblin' })).toContainText('Bestiarium');
  });
});
