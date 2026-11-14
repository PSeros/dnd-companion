import { AttunementError, type InventoryEntryId, NO_ITEM_MECHANICS, NotEnoughCoinsError } from '@dnd/domain';
import { CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError, CompendiumEntryNotFoundError } from '../errors';
import type { InventoryChange } from './inventoryChange';

async function aCharacterWith(...changes: InventoryChange[]) {
  const characters = new CharacterTestbed();
  const lyra = characters.user('Lyra');
  const characterId = await characters.characterOf(lyra);
  for (const change of changes) {
    await characters.changeInventory.execute({ actorId: lyra, characterId, change });
  }
  const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
  const change = (next: InventoryChange) =>
    characters.changeInventory.execute({ actorId: lyra, characterId, change: next });
  return { characters, lyra, characterId, view, change };
}

const add = (itemId: string, quantity = 1): InventoryChange => ({
  kind: 'addItem',
  itemId,
  quantity,
  containerId: null,
  baseItemId: null,
});

describe('ChangeInventory', () => {
  it('Given ein Kettenhemd, When es am Körper liegt, Then bestimmt es die RK (13 + GES max. 2)', async () => {
    const { view } = await aCharacterWith(add('2014:kettenhemd'));

    const { sheet } = await view();

    expect(sheet?.armorClass).toBe(15);
  });

  it('Given ein Kettenhemd und ein Schild, When das Schild in den Rucksack kommt, Then sinkt die RK um 2', async () => {
    const { view, change } = await aCharacterWith(add('2014:kettenhemd'), add('2014:schild'), add('2014:rucksack'));
    const entries = (await view()).inventory.entries;
    const id = (name: string) => entries.find((entry) => entry.item?.name === name)?.entry.id as InventoryEntryId;
    const before = (await view()).sheet?.armorClass;

    await change({ kind: 'move', entryId: id('Schild'), containerId: id('Rucksack') });

    expect([before, (await view()).sheet?.armorClass]).toEqual([17, 15]);
  });

  it('Given eine Entdeckerausrüstung, When sie hinzukommt, Then liegen die Fackeln im Rucksack', async () => {
    const { view } = await aCharacterWith(add('2014:entdeckerausruestung'));

    const { inventory } = await view();

    const backpack = inventory.entries.find((entry) => entry.item?.name === 'Rucksack')?.entry;
    expect(inventory.entries.map(({ entry }) => [entry.item.source, entry.quantity, entry.containerId])).toEqual([
      ['compendium', 1, null],
      ['compendium', 10, backpack?.id],
    ]);
    expect(inventory.weight).toBe(7.5);
  });

  it('Given ein Ring des Schutzes, When er eingestimmt wird, Then steigt die RK um 1', async () => {
    const { view, change } = await aCharacterWith(add('2014:ring-des-schutzes'));
    const [ring] = (await view()).inventory.entries;

    await change({ kind: 'setAttunement', entryId: ring?.entry.id as InventoryEntryId, attuned: true });

    expect([(await view()).sheet?.armorClass, (await view()).inventory.attuned]).toEqual([14, 1]);
  });

  it('Given ein Dolch, When der Bogen berechnet wird, Then nennt er Angriff und Schaden mit Geschicklichkeit', async () => {
    const { view } = await aCharacterWith(add('2014:dolch'));

    const [dagger] = (await view()).inventory.entries;

    expect(dagger?.attack).toMatchObject({
      ability: 'dexterity',
      attackBonus: 5,
      damage: { dice: '1W4', modifier: 3, type: 'piercing' },
    });
  });

  it('Given ein Langbogen ohne Übung, When eingestimmte Armschienen des Bogenschützen dazukommen, Then ist er geübt und macht 2 Schaden mehr', async () => {
    const { view, change } = await aCharacterWith(add('2014:langbogen'), add('2014:armschienen-des-bogenschuetzen'));
    const entries = (await view()).inventory.entries;
    const bracers = entries.find((entry) => entry.item?.name === 'Armschienen des Bogenschützen')?.entry;
    const bow = async () => (await view()).inventory.entries.find((entry) => entry.item?.name === 'Langbogen');
    const before = (await bow())?.attack;

    await change({ kind: 'setAttunement', entryId: bracers?.id as InventoryEntryId, attuned: true });

    const after = (await bow())?.attack;
    expect([before, after]).toMatchObject([
      { proficient: false, damage: { modifier: 3 } },
      { proficient: true, damage: { modifier: 5 } },
    ]);
  });

  it('Given eine Fackel, When sie eingestimmt werden soll, Then verlangt sie keine Einstimmung', async () => {
    const { view, change } = await aCharacterWith(add('2014:fackel'));
    const [torch] = (await view()).inventory.entries;

    const attuning = change({ kind: 'setAttunement', entryId: torch?.entry.id as InventoryEntryId, attuned: true });

    await expect(attuning).rejects.toThrow(AttunementError);
  });

  it('Given ein eigener Gegenstand, When er hinzukommt, Then steht er mit Namen und Gewicht im Inventar', async () => {
    const { view } = await aCharacterWith({
      kind: 'addCustomItem',
      quantity: 2,
      containerId: null,
      item: {
        name: 'Versiegelter Brief',
        category: 'gear',
        rarity: null,
        weight: 0.25,
        cost: null,
        attunement: false,
        charges: null,
        container: false,
        weapon: null,
        armor: null,
        bonus: null,
        mechanics: NO_ITEM_MECHANICS,
        description: '',
      },
    });

    const { inventory } = await view();

    expect([inventory.entries[0]?.item?.name, inventory.weight]).toEqual(['Versiegelter Brief', 0.5]);
  });

  it('Given ein eigenes Amulett mit 20 Ladungen, das leer beginnt, When es hinzukommt, Then sind alle 20 verbraucht', async () => {
    const { view } = await aCharacterWith({
      kind: 'addCustomItem',
      quantity: 1,
      containerId: null,
      item: {
        name: 'Seelenamulett',
        category: 'wondrous',
        rarity: 'rare',
        weight: null,
        cost: null,
        attunement: false,
        charges: { maximum: 20, recharge: null, start: 'empty', gainOnDamage: { divisor: 2 } },
        container: false,
        weapon: null,
        armor: null,
        bonus: null,
        mechanics: NO_ITEM_MECHANICS,
        description: '',
      },
    });

    const { inventory } = await view();

    expect(inventory.entries[0]?.entry.chargesUsed).toBe(20);
  });

  it('Given ein unbekannter Gegenstand, When er hinzugefügt werden soll, Then gibt es ihn nicht', async () => {
    const { change } = await aCharacterWith();

    await expect(change(add('2014:gibt-es-nicht'))).rejects.toThrow(CompendiumEntryNotFoundError);
  });

  it('Given 10 GM, When 12 GM gezahlt werden, Then reicht es nicht – mit Wechseln aus Platin aber schon', async () => {
    const { view, change } = await aCharacterWith(
      { kind: 'addCoins', amount: { coin: 'gp', amount: 10 } },
      { kind: 'addCoins', amount: { coin: 'pp', amount: 1 } },
    );

    const paying = change({ kind: 'payCoins', amount: { coin: 'gp', amount: 12 } });
    await expect(paying).rejects.toThrow(NotEnoughCoinsError);
    await change({ kind: 'payCoinsWithChange', amount: { coin: 'gp', amount: 12 } });

    expect((await view()).inventory.coins).toEqual({ cp: 0, sp: 0, ep: 0, gp: 8, pp: 0 });
  });

  it('Given ein fremder Charakter, When jemand dessen Inventar ändert, Then gibt es den Charakter für ihn nicht', async () => {
    const { characters, characterId } = await aCharacterWith();

    const changing = characters.changeInventory.execute({
      actorId: characters.user('Morn'),
      characterId,
      change: add('2014:fackel'),
    });

    await expect(changing).rejects.toThrow(CharacterNotFoundError);
  });
});
