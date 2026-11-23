import { homebrewFeature, type LevelUp } from '@dnd/domain';
import { anIronSkinFeat, CharacterTestbed, HIGH_ELF_WIZARD_BUILD, ScriptedRandomSource } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  CharacterNotFoundError,
  CompendiumEntryNotFoundError,
  InvalidCharacterBuildError,
  InvalidLevelUpError,
} from '../errors';
import type { LevelUpSpells } from './levelUpCharacter';
import { RollHitPoints } from './rollHitPoints';

const NO_SPELLS: LevelUpSpells = { learn: [], forget: [] };

const toLevel2: LevelUp = {
  target: { kind: 'existing', index: 0 },
  hitPointRoll: null,
  subclass: 'Hervorrufer',
  feat: null,
  skills: [],
  featureChoices: [],
};

async function aWizard() {
  const characters = new CharacterTestbed();
  const lyra = characters.user('Lyra');
  const characterId = await characters.characterOf(lyra);
  const levelUp = (levelUp: LevelUp, spells = NO_SPELLS) =>
    characters.levelUp.execute({ actorId: lyra, characterId, levelUp, spells });
  const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
  return { characters, lyra, characterId, levelUp, view };
}

describe('LevelUpCharacter', () => {
  it('Given einen unverletzten Magier der Stufe 1, When er mit festem Wert aufsteigt, Then wachsen Maximum und aktuelle TP um 5', async () => {
    const { levelUp, view } = await aWizard();
    await levelUp(toLevel2);

    const { sheet, character } = await view();

    expect([sheet?.level, sheet?.hitPoints.maximum, character.state.hitPoints]).toEqual([2, 12, 12]);
  });

  it('Given einen gewürfelten Wert, When aufgestiegen wird, Then zählt der Wurf samt Konstitution', async () => {
    const { levelUp, view } = await aWizard();
    await levelUp({ ...toLevel2, hitPointRoll: 1 });

    const { sheet } = await view();

    expect(sheet?.hitPoints.maximum).toBe(9);
  });

  it('Given Stufe 2 ohne Unterklasse, When aufgestiegen wird, Then nennt die Ablehnung die fehlende Unterklasse', async () => {
    const { levelUp } = await aWizard();

    const leveling = levelUp({ ...toLevel2, subclass: null });

    await expect(leveling).rejects.toMatchObject(new InvalidLevelUpError(['subclassMissing']));
  });

  it('Given eine Unterklasse, die es nicht gibt, When aufgestiegen wird, Then wird sie abgelehnt', async () => {
    const { levelUp } = await aWizard();

    const leveling = levelUp({ ...toLevel2, subclass: 'Schule der Erfindung' });

    await expect(leveling).rejects.toThrow(CompendiumEntryNotFoundError);
  });

  it('Given einen neuen Zauber, When aufgestiegen wird, Then steht er beim Magier', async () => {
    const { levelUp, view } = await aWizard();
    await levelUp(toLevel2, { learn: ['2014:magisches-geschoss'], forget: [] });

    const { character } = await view();

    expect(character.spells.map(({ spell, className }) => [spell.name, className])).toEqual([
      ['Magisches Geschoss', 'Magier'],
    ]);
  });

  it('Given eine Klasse, die der Charakter nicht hat, When sie aufsteigen soll, Then wird das abgelehnt', async () => {
    const { characters, lyra, characterId } = await aWizard();

    const leveling = characters.levelUp.execute({
      actorId: lyra,
      characterId,
      levelUp: { ...toLevel2, target: { kind: 'existing', index: 3 } },
      spells: NO_SPELLS,
    });

    await expect(leveling).rejects.toMatchObject(new InvalidLevelUpError(['classUnavailable']));
  });

  it('Given den Charakter eines anderen, When er aufsteigen soll, Then gilt er als nicht vorhanden', async () => {
    const { characters, characterId } = await aWizard();
    const mara = characters.user('Mara');

    const leveling = characters.levelUp.execute({ actorId: mara, characterId, levelUp: toLevel2, spells: NO_SPELLS });

    await expect(leveling).rejects.toThrow(CharacterNotFoundError);
  });

  it('Given Stufe 4 mit dem Talent Ringer, When aufgestiegen wird, Then steht es bei den Merkmalen', async () => {
    const { levelUp, view } = await aWizard();
    await levelUp(toLevel2);
    await levelUp({ ...toLevel2, subclass: null });
    await levelUp({
      ...toLevel2,
      subclass: null,
      feat: { kind: 'feat', id: '2014:ringer', name: 'Ringer', ability: null },
    });

    const { features } = await view();

    expect(features.at(-1)?.feature.name).toBe('Ringer');
  });

  it('Given das Talent Ringer der Regeln 2014, When es Stärke heben soll, Then wird das abgelehnt', async () => {
    const { levelUp } = await aWizard();
    await levelUp(toLevel2);
    await levelUp({ ...toLevel2, subclass: null });

    const leveling = levelUp({
      ...toLevel2,
      subclass: null,
      feat: { kind: 'feat', id: '2014:ringer', name: 'Ringer', ability: 'strength' },
    });

    await expect(leveling).rejects.toMatchObject(new InvalidLevelUpError(['featInvalid']));
  });
});

describe('Homebrew-Talent mit Mechanik', () => {
  it('Given ein eigenes Talent mit RK +1, When es mit Stufe 4 genommen wird, Then zählt es am Bogen', async () => {
    const { characters, lyra, levelUp, view } = await aWizard();
    const { id } = await characters.createHomebrew.execute({
      actorId: lyra,
      edition: '2014',
      content: anIronSkinFeat(),
    });
    const featId = homebrewFeature(await characters.getHomebrew.execute({ actorId: lyra, id }))?.id ?? '';
    await levelUp(toLevel2);
    await levelUp({ ...toLevel2, subclass: null });
    await levelUp({
      ...toLevel2,
      subclass: null,
      feat: { kind: 'feat', id: featId, name: 'Eiserne Haut', ability: null },
    });

    const { sheet } = await view();

    expect(sheet?.armorClass).toBe(14);
  });

  it('Given ein eigenes Talent, das Konstitution hebt, When es mit Stufe 4 genommen wird, Then steigt sie um 1', async () => {
    const { characters, lyra, levelUp, view } = await aWizard();
    const { id } = await characters.createHomebrew.execute({
      actorId: lyra,
      edition: '2014',
      content: anIronSkinFeat({ abilityIncrease: ['constitution'] }),
    });
    const featId = homebrewFeature(await characters.getHomebrew.execute({ actorId: lyra, id }))?.id ?? '';
    await levelUp(toLevel2);
    await levelUp({ ...toLevel2, subclass: null });
    await levelUp({
      ...toLevel2,
      subclass: null,
      feat: { kind: 'feat', id: featId, name: 'Eiserne Haut', ability: 'constitution' },
    });

    const { sheet } = await view();

    expect(sheet?.abilities.constitution.score).toBe(14);
  });
});

describe('UpdateCharacter', () => {
  it('Given einen Magier, When Name und Konstitution geändert werden, Then folgen die TP dem neuen Maximum', async () => {
    const { characters, lyra, characterId, view } = await aWizard();
    await characters.updateCharacter.execute({
      actorId: lyra,
      characterId,
      name: 'Elaria Sternwind',
      build: {
        ...HIGH_ELF_WIZARD_BUILD,
        baseAbilityScores: { ...HIGH_ELF_WIZARD_BUILD.baseAbilityScores, constitution: 15, intelligence: 13 },
      },
    });

    const { character, sheet } = await view();

    expect([character.name, sheet?.hitPoints.maximum, character.state.hitPoints]).toEqual(['Elaria Sternwind', 8, 8]);
  });

  it('Given einen Aufbau ohne Hintergrund, When gespeichert wird, Then wird er abgelehnt', async () => {
    const { characters, lyra, characterId } = await aWizard();

    const updating = characters.updateCharacter.execute({
      actorId: lyra,
      characterId,
      name: 'Elaria',
      build: { ...HIGH_ELF_WIZARD_BUILD, background: null },
    });

    await expect(updating).rejects.toMatchObject(new InvalidCharacterBuildError(['backgroundMissing']));
  });
});

describe('GetLevelUpOptions', () => {
  it('Given das Kompendium, When die Optionen geladen werden, Then gibt es die Talente der Regelversion', async () => {
    const { characters, lyra, characterId } = await aWizard();

    const options = await characters.getLevelUpOptions.execute({ actorId: lyra, characterId });

    expect(options.feats.map(({ name }) => name)).toEqual(['Ringer']);
  });
});

describe('RollHitPoints', () => {
  it('Given einen W6, When gewürfelt wird, Then kommt das Ergebnis vom Zufall', () => {
    const roll = new RollHitPoints({ random: new ScriptedRandomSource([4]) });

    expect(roll.execute({ die: 6 })).toBe(4);
  });
});
