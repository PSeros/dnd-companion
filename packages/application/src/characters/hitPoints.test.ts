import { DeathSaveNotPossibleError, type InventoryEntryId, passiveMechanics, RestNotPossibleError } from '@dnd/domain';
import { anItem, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import type { InventoryChange } from './inventoryChange';
import type { StateChange } from './stateChange';

/** Ein Magier der 1. Stufe: 7 TP, ein W6-Trefferwürfel, KON +1 */
async function aWizardAfter(...changes: StateChange[]) {
  const characters = new CharacterTestbed();
  const lyra = characters.user('Lyra');
  const characterId = await characters.characterOf(lyra);
  const changeState = (change: StateChange) => characters.changeState.execute({ actorId: lyra, characterId, change });
  for (const change of changes) {
    await changeState(change);
  }
  const state = async () => (await characters.getCharacter.execute({ actorId: lyra, characterId })).character.state;
  return { changeState, state };
}

const damage = (amount: number): StateChange => ({ kind: 'damage', amount });

describe('TP ändern', () => {
  it('Given 7 TP, When 3 Schaden eingetragen werden, Then bleiben 4', async () => {
    const { changeState, state } = await aWizardAfter();

    await changeState(damage(3));

    expect((await state()).hitPoints).toBe(4);
  });

  it('Given 4 TP, When 10 geheilt werden, Then sind es wieder 7', async () => {
    const { changeState, state } = await aWizardAfter(damage(3));

    await changeState({ kind: 'heal', amount: 10 });

    expect((await state()).hitPoints).toBe(7);
  });

  it('Given 0 TP, When eine 14 als Todesrettungswurf eingetragen wird, Then zählt ein Erfolg', async () => {
    const { changeState, state } = await aWizardAfter(damage(7));

    await changeState({ kind: 'deathSave', natural: 14 });

    expect((await state()).deathSaves).toEqual({ successes: 1, failures: 0 });
  });

  it('Given TP über 0, When ein Todesrettungswurf eingetragen wird, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardAfter();

    await expect(changeState({ kind: 'deathSave', natural: 14 })).rejects.toThrow(DeathSaveNotPossibleError);
  });
});

describe('Rasten', () => {
  it('Given 2 TP, When bei der kurzen Rast eine 4 auf dem W6 eingetragen wird, Then heilt sie 4 + 1', async () => {
    const { changeState, state } = await aWizardAfter(damage(5));

    await changeState({ kind: 'shortRest', hitDice: [{ die: 6, rolled: 4 }] });

    const after = await state();
    expect([after.hitPoints, after.hitDiceSpent]).toEqual([7, { 6: 1 }]);
  });

  it('Given keine W8-Trefferwürfel, When einer ausgegeben werden soll, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardAfter(damage(5));

    await expect(changeState({ kind: 'shortRest', hitDice: [{ die: 8, rolled: 4 }] })).rejects.toThrow(
      RestNotPossibleError,
    );
  });

  it('Given Schaden und verbrauchte Plätze, When lange gerastet wird, Then ist alles wieder da', async () => {
    const { changeState, state } = await aWizardAfter(damage(5), {
      kind: 'spendResource',
      poolId: 'spellSlot:1',
      amount: 2,
    });

    await changeState({ kind: 'longRest' });

    const after = await state();
    expect([after.hitPoints, after.resourcesUsed]).toEqual([7, { 'spellSlot:1': 0 }]);
  });

  it('Given 0 TP, When lange gerastet werden soll, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardAfter(damage(7));

    await expect(changeState({ kind: 'longRest' })).rejects.toThrow(RestNotPossibleError);
  });
});

describe('TP-Maximum mit Gegenständen', () => {
  const AMULET = anItem({
    name: 'Amulett',
    slug: 'amulett',
    category: 'ring',
    rarity: 'rare',
    attunement: true,
    weight: null,
    mechanics: passiveMechanics([{ kind: 'stat', stat: 'hitPointMaximum', operation: 'add', value: 10 }]),
  });

  /** Ein Magier mit 7 TP, dessen eingestimmtes Amulett das Maximum auf 17 hebt */
  async function aWizardWithAmulet() {
    const characters = new CharacterTestbed({
      ...CHARACTER_CATALOG,
      items: [...(CHARACTER_CATALOG.items ?? []), AMULET],
    });
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    const changeInventory = (change: InventoryChange) =>
      characters.changeInventory.execute({ actorId: lyra, characterId, change });
    await changeInventory({ kind: 'addItem', itemId: AMULET.id, quantity: 1, containerId: null, baseItemId: null });
    const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
    const [entry] = (await view()).inventory.entries;
    await changeInventory({ kind: 'setAttunement', entryId: entry?.entry.id as InventoryEntryId, attuned: true });
    const changeState = (change: StateChange) => characters.changeState.execute({ actorId: lyra, characterId, change });
    return { changeState, hitPoints: async () => (await view()).character.state.hitPoints };
  }

  it('Given ein Gegenstand hebt das Maximum, When geheilt wird, Then gilt das höhere Maximum', async () => {
    const { changeState, hitPoints } = await aWizardWithAmulet();

    await changeState({ kind: 'heal', amount: 5 });

    expect(await hitPoints()).toBe(12);
  });

  it('Given TP über dem Maximum ohne Gegenstand, When wenig geheilt wird, Then sinken sie nicht', async () => {
    const { changeState, hitPoints } = await aWizardWithAmulet();
    await changeState({ kind: 'heal', amount: 5 });

    await changeState({ kind: 'heal', amount: 1 });

    expect(await hitPoints()).toBe(13);
  });

  it('Given ein Gegenstand hebt das Maximum, When lang gerastet wird, Then füllt es bis dorthin auf', async () => {
    const { changeState, hitPoints } = await aWizardWithAmulet();

    await changeState({ kind: 'longRest' });

    expect(await hitPoints()).toBe(17);
  });
});
