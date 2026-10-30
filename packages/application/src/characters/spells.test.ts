import {
  CharacterSpellNotFoundError,
  InvalidSpellSlotError,
  NotASpellcastingClassError,
  NotEnoughResourceError,
  ResourcePoolNotFoundError,
} from '@dnd/domain';
import { CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError, CompendiumEntryNotFoundError } from '../errors';
import type { SpellChange } from './spellChange';
import type { StateChange } from './stateChange';

const MAGIC_MISSILE = 'srd51:magisches-geschoss';
const DETECT_MAGIC = 'srd51:magie-entdecken';
const FIRE_BOLT = 'srd51:feuerpfeil';

async function aWizardWith(...changes: SpellChange[]) {
  const characters = new CharacterTestbed();
  const lyra = characters.user('Lyra');
  const characterId = await characters.characterOf(lyra);
  for (const change of changes) {
    await characters.changeSpells.execute({ actorId: lyra, characterId, change });
  }
  const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
  const changeSpells = (change: SpellChange) => characters.changeSpells.execute({ actorId: lyra, characterId, change });
  const changeState = (change: StateChange) => characters.changeState.execute({ actorId: lyra, characterId, change });
  return { characters, characterId, view, changeSpells, changeState };
}

const learn = (spellId: string): SpellChange => ({ kind: 'learn', spellId, className: 'Magier' });
const prepare = (spellId: string): SpellChange => ({
  kind: 'setPrepared',
  spellId,
  className: 'Magier',
  prepared: true,
});

const remaining = async (view: () => ReturnType<CharacterTestbed['getCharacter']['execute']>, poolId: string) =>
  (await view()).sheet?.resources.find(({ pool }) => pool.id === poolId)?.remaining;

describe('ChangeSpells', () => {
  it('Given einen Magier, When er einen Zauber ins Zauberbuch schreibt, Then steht er unvorbereitet in der Liste', async () => {
    const { view, changeSpells } = await aWizardWith();

    await changeSpells(learn(MAGIC_MISSILE));

    const { spells } = await view();
    expect(spells.entries.map(({ entry, spell, ready }) => [entry.spell.name, spell?.level, ready])).toEqual([
      ['Magisches Geschoss', 1, false],
    ]);
  });

  it('Given einen Zauber im Zauberbuch, When er vorbereitet wird, Then ist er bereit und zählt zur Höchstzahl', async () => {
    const { view, changeSpells } = await aWizardWith(learn(MAGIC_MISSILE), learn(FIRE_BOLT));

    await changeSpells(prepare(MAGIC_MISSILE));

    const { spells } = await view();
    expect(spells.classes).toEqual([
      {
        className: 'Magier',
        spellList: 'wizard',
        mode: 'spellbook',
        maxSpellLevel: 1,
        cantrips: { count: 1, maximum: 3 },
        spells: { count: 1, maximum: 4 },
      },
    ]);
  });

  it('Given einen Magier, When er für eine fremde Klasse lernen will, Then wird abgelehnt', async () => {
    const { changeSpells } = await aWizardWith();

    await expect(changeSpells({ kind: 'learn', spellId: MAGIC_MISSILE, className: 'Kleriker' })).rejects.toThrow(
      NotASpellcastingClassError,
    );
  });

  it('Given einen Charakter nach 2014, When er einen Zauber von 2024 lernen will, Then gibt es ihn nicht', async () => {
    const { changeSpells } = await aWizardWith();

    await expect(changeSpells(learn('srd521:magisches-geschoss'))).rejects.toThrow(CompendiumEntryNotFoundError);
  });

  it('Given einen fremden Charakter, When jemand dessen Zauber ändern will, Then gibt es ihn nicht', async () => {
    const { characters, characterId } = await aWizardWith();
    const mara = characters.user('Mara');

    await expect(
      characters.changeSpells.execute({ actorId: mara, characterId, change: learn(MAGIC_MISSILE) }),
    ).rejects.toThrow(CharacterNotFoundError);
  });
});

describe('ChangeCharacterState', () => {
  it('Given zwei Plätze des 1. Grades, When Magisches Geschoss damit gewirkt wird, Then bleibt einer', async () => {
    const { view, changeState } = await aWizardWith(learn(MAGIC_MISSILE), prepare(MAGIC_MISSILE));

    await changeState({ kind: 'castSpell', spellId: MAGIC_MISSILE, poolId: 'spellSlot:1' });

    expect(await remaining(view, 'spellSlot:1')).toBe(1);
  });

  it('Given ein Ritual mit Konzentration, When es ohne Platz gewirkt wird, Then hält der Magier Konzentration', async () => {
    const { view, changeState } = await aWizardWith(learn(DETECT_MAGIC));

    await changeState({ kind: 'castSpell', spellId: DETECT_MAGIC, poolId: null });

    const { character, sheet } = await view();
    expect([character.state.concentratingOn, sheet?.resources[0]?.remaining]).toEqual(['Magie entdecken', 2]);
  });

  it('Given einen Zauber ab Grad 1, When er ohne Platz gewirkt werden soll, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardWith(learn(MAGIC_MISSILE));

    await expect(changeState({ kind: 'castSpell', spellId: MAGIC_MISSILE, poolId: null })).rejects.toThrow(
      InvalidSpellSlotError,
    );
  });

  it('Given einen Zauber, den der Charakter nicht hat, When er gewirkt werden soll, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardWith();

    await expect(changeState({ kind: 'castSpell', spellId: MAGIC_MISSILE, poolId: 'spellSlot:1' })).rejects.toThrow(
      CharacterSpellNotFoundError,
    );
  });

  it('Given eine laufende Konzentration, When sie beendet wird, Then ist sie weg', async () => {
    const { view, changeState } = await aWizardWith(learn(DETECT_MAGIC));
    await changeState({ kind: 'castSpell', spellId: DETECT_MAGIC, poolId: null });

    await changeState({ kind: 'endConcentration' });

    expect((await view()).character.state.concentratingOn).toBeNull();
  });

  it('Given Arkane Erholung, When sie abgehakt wird, Then ist keine Anwendung mehr übrig', async () => {
    const { view, changeState } = await aWizardWith();

    await changeState({ kind: 'spendResource', poolId: 'wizard.arcaneRecovery', amount: 1 });

    expect(await remaining(view, 'wizard.arcaneRecovery')).toBe(0);
  });

  it('Given eine verbrauchte Anwendung, When sie zurückgeholt wird, Then ist sie wieder da', async () => {
    const { view, changeState } = await aWizardWith();
    await changeState({ kind: 'spendResource', poolId: 'wizard.arcaneRecovery', amount: 1 });

    await changeState({ kind: 'regainResource', poolId: 'wizard.arcaneRecovery', amount: 1 });

    expect(await remaining(view, 'wizard.arcaneRecovery')).toBe(1);
  });

  it('Given keine Anwendung mehr, When noch eine abgehakt werden soll, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardWith();
    await changeState({ kind: 'spendResource', poolId: 'wizard.arcaneRecovery', amount: 1 });

    await expect(changeState({ kind: 'spendResource', poolId: 'wizard.arcaneRecovery', amount: 1 })).rejects.toThrow(
      NotEnoughResourceError,
    );
  });

  it('Given eine unbekannte Ressource, When sie abgehakt werden soll, Then wird abgelehnt', async () => {
    const { changeState } = await aWizardWith();

    await expect(changeState({ kind: 'spendResource', poolId: 'barbarian.rage', amount: 1 })).rejects.toThrow(
      ResourcePoolNotFoundError,
    );
  });
});
