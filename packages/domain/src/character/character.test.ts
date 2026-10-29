import { describe, expect, it } from 'vitest';
import { asCharacterId, asUserId } from '../shared/ids';
import {
  assertOwnedBy,
  CharacterPermissionError,
  createCharacter,
  InvalidCharacterNameError,
  type NewCharacter,
} from './character';
import { EMPTY_BUILD } from './characterBuild';

const lyra = asUserId('lyra');

const aNewCharacter = (changes: Partial<NewCharacter> = {}): NewCharacter => ({
  id: asCharacterId('c1'),
  ownerId: lyra,
  name: 'Elaria',
  edition: '2014',
  build: EMPTY_BUILD,
  hitPointMaximum: 7,
  now: new Date('2026-10-28T20:00:00Z'),
  ...changes,
});

describe('createCharacter', () => {
  it('Given einen Namen mit Leerzeichen, When der Charakter entsteht, Then ist er getrimmt und unverletzt', () => {
    const character = createCharacter(aNewCharacter({ name: '  Elaria  ' }));

    expect([character.name, character.state.hitPoints, character.version]).toEqual(['Elaria', 7, 0]);
  });

  it('Given einen leeren Namen, When der Charakter entsteht, Then wird das abgelehnt', () => {
    expect(() => createCharacter(aNewCharacter({ name: '   ' }))).toThrow(InvalidCharacterNameError);
  });
});

describe('assertOwnedBy', () => {
  it('Given einen fremden Charakter, When ein anderer ihn ändern will, Then fehlt die Berechtigung', () => {
    const character = createCharacter(aNewCharacter());

    expect(() => assertOwnedBy(character, asUserId('morn'), 'löschen')).toThrow(CharacterPermissionError);
  });
});
