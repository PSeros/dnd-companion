import { DeathSaveNotPossibleError, RestNotPossibleError } from '@dnd/domain';
import { CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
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
