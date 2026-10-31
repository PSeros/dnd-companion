import { CharacterTestbed, HIGH_ELF_WIZARD_BUILD, ScriptedRandomSource } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError, InvalidCharacterBuildError } from '../errors';
import { RollAbilityScores } from './rollAbilityScores';

describe('CreateCharacter', () => {
  it('Given einen vollständigen Aufbau, When der Charakter angelegt wird, Then steht er mit vollen TP in der Liste', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    await characters.createCharacter.execute({
      actorId: lyra,
      name: 'Elaria',
      edition: '2014',
      build: HIGH_ELF_WIZARD_BUILD,
    });

    const list = await characters.listMyCharacters.execute({ actorId: lyra });

    expect(list.map(({ name, species, classes, level }) => ({ name, species, classes, level }))).toEqual([
      { name: 'Elaria', species: 'Hochelf', classes: [{ name: 'Magier', level: 1 }], level: 1 },
    ]);
  });

  it('Given gewählte Zauber, When ein Magier angelegt wird, Then stehen sie beim Magier', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const { characterId } = await characters.createCharacter.execute({
      actorId: lyra,
      name: 'Elaria',
      edition: '2014',
      build: HIGH_ELF_WIZARD_BUILD,
      spells: ['srd51:magisches-geschoss'],
    });

    const { character } = await characters.getCharacter.execute({ actorId: lyra, characterId });

    expect(character.spells.map(({ spell, className }) => [spell.name, className])).toEqual([
      ['Magisches Geschoss', 'Magier'],
    ]);
  });

  it('Given einen Aufbau ohne Hintergrund und Fertigkeiten, When angelegt wird, Then nennt die Ablehnung die offenen Punkte', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');

    const creating = characters.createCharacter.execute({
      actorId: lyra,
      name: 'Elaria',
      edition: '2014',
      build: { ...HIGH_ELF_WIZARD_BUILD, background: null, classSkills: [] },
    });

    await expect(creating).rejects.toMatchObject(
      new InvalidCharacterBuildError(['backgroundMissing', 'classSkillsInvalid']),
    );
  });

  it('Given einen Aufbau aus 2014, When er als 2024 angelegt wird, Then fehlen die Einträge dieser Regelversion', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');

    const creating = characters.createCharacter.execute({
      actorId: lyra,
      name: 'Elaria',
      edition: '2024',
      build: HIGH_ELF_WIZARD_BUILD,
    });

    await expect(creating).rejects.toThrow(InvalidCharacterBuildError);
  });
});

describe('GetCharacter', () => {
  it('Given einen eigenen Charakter, When er geladen wird, Then ist sein Bogen berechnet', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);

    const view = await characters.getCharacter.execute({ actorId: lyra, characterId });

    expect([view.character.state.hitPoints, view.sheet?.hitPoints.maximum, view.sheet?.armorClass]).toEqual([7, 7, 13]);
  });

  it('Given einen fremden Charakter, When jemand anderes ihn lädt, Then gibt es ihn nicht', async () => {
    const characters = new CharacterTestbed();
    const characterId = await characters.characterOf(characters.user('Lyra'));

    const loading = characters.getCharacter.execute({ actorId: characters.user('Morn'), characterId });

    await expect(loading).rejects.toThrow(CharacterNotFoundError);
  });
});

describe('DeleteCharacter', () => {
  it('Given einen eigenen Charakter, When er gelöscht wird, Then ist die Liste leer', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    await characters.deleteCharacter.execute({ actorId: lyra, characterId });

    const list = await characters.listMyCharacters.execute({ actorId: lyra });

    expect(list).toEqual([]);
  });
});

describe('ListBuildOptions', () => {
  it('Given eine Regelversion, When die Optionen geladen werden, Then kommen Einträge und Unterklassen je Klasse', async () => {
    const characters = new CharacterTestbed();

    const options = await characters.listBuildOptions.execute({ viewerId: characters.user('Lyra'), edition: '2014' });

    expect([options.catalog.species.map((species) => species.name), options.subclasses]).toEqual([
      ['Elf', 'Hochelf'],
      { 'srd51:magier': ['Hervorrufer'] },
    ]);
  });
});

describe('RollAbilityScores', () => {
  it('Given vorgegebene Würfe, When sechs Werte gewürfelt werden, Then fällt je der niedrigste Würfel weg', () => {
    const faces = [6, 6, 6, 1, ...Array.from({ length: 20 }, () => 3)];
    const roll = new RollAbilityScores({ random: new ScriptedRandomSource(faces) });

    const scores = roll.execute();

    expect(scores.map((score) => score.total)).toEqual([18, 9, 9, 9, 9, 9]);
  });
});
