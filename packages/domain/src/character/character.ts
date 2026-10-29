import type { Edition } from '../campaign/edition';
import type { CharacterId, UserId } from '../shared/ids';
import type { CharacterBuild } from './characterBuild';
import { type CharacterNotes, EMPTY_NOTES } from './characterNotes';
import { type CharacterState, freshCharacterState } from './characterState';

/** Ein Charakter gehört einem Benutzer; Abenteuer kommen später über eine Zuweisung dazu. */
export interface Character {
  readonly id: CharacterId;
  readonly ownerId: UserId;
  readonly name: string;
  readonly edition: Edition;
  readonly build: CharacterBuild;
  readonly state: CharacterState;
  readonly notes: CharacterNotes;
  /** Wann das Charakterbild zuletzt geändert wurde (für Links, die bei neuem Bild neu laden); null = keines */
  readonly portraitUpdatedAt: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export const MAX_CHARACTER_NAME_LENGTH = 80;

export class InvalidCharacterNameError extends Error {
  constructor() {
    super(`Der Name eines Charakters braucht 1 bis ${MAX_CHARACTER_NAME_LENGTH} Zeichen`);
    this.name = 'InvalidCharacterNameError';
  }
}

export class CharacterPermissionError extends Error {
  constructor(action: string) {
    super(`Keine Berechtigung für diesen Charakter: ${action}`);
    this.name = 'CharacterPermissionError';
  }
}

export interface NewCharacter {
  readonly id: CharacterId;
  readonly ownerId: UserId;
  readonly name: string;
  readonly edition: Edition;
  readonly build: CharacterBuild;
  /** Aus dem Aufbau berechnet; ein neuer Charakter beginnt unverletzt. */
  readonly hitPointMaximum: number;
  readonly now: Date;
}

export function createCharacter(input: NewCharacter): Character {
  return {
    id: input.id,
    ownerId: input.ownerId,
    name: characterName(input.name),
    edition: input.edition,
    build: input.build,
    state: freshCharacterState(input.hitPointMaximum),
    notes: EMPTY_NOTES,
    portraitUpdatedAt: null,
    createdAt: input.now,
    updatedAt: input.now,
    version: 0,
  };
}

export function withNotes(character: Character, notes: CharacterNotes, now: Date): Character {
  return { ...character, notes, updatedAt: now };
}

export function withPortrait(character: Character, now: Date): Character {
  return { ...character, portraitUpdatedAt: now, updatedAt: now };
}

export function withoutPortrait(character: Character, now: Date): Character {
  return { ...character, portraitUpdatedAt: null, updatedAt: now };
}

/** Nur der Besitzer darf seinen Charakter ändern oder löschen. */
export function assertOwnedBy(character: Character, actorId: UserId, action: string): void {
  if (character.ownerId !== actorId) {
    throw new CharacterPermissionError(action);
  }
}

function characterName(name: string): string {
  const trimmed = name.trim();
  if (trimmed === '' || trimmed.length > MAX_CHARACTER_NAME_LENGTH) {
    throw new InvalidCharacterNameError();
  }
  return trimmed;
}
