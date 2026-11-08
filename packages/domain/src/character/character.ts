import { type Campaign, requireRole } from '../campaign/campaign';
import type { Edition } from '../campaign/edition';
import { EMPTY_INVENTORY, type Inventory } from '../inventory/inventory';
import type { CampaignId, CharacterId, UserId } from '../shared/ids';
import type { Companion } from '../companion/companion';
import type { CharacterBuild } from './characterBuild';
import { type CharacterNotes, EMPTY_NOTES } from './characterNotes';
import { characterProfile } from './characterProfile';
import type { CharacterSpell } from './characterSpells';
import { type CharacterState, freshCharacterState } from './characterState';

/** Ein Charakter gehört einem Benutzer und spielt in höchstens einem Abenteuer. */
export interface Character {
  readonly id: CharacterId;
  readonly ownerId: UserId;
  readonly name: string;
  readonly edition: Edition;
  /** null = spielt in keinem Abenteuer */
  readonly campaignId: CampaignId | null;
  readonly build: CharacterBuild;
  readonly state: CharacterState;
  readonly inventory: Inventory;
  /** Bekannte, vorbereitete und im Zauberbuch geführte Zauber */
  readonly spells: readonly CharacterSpell[];
  /** Tiergestalt: 2024 die bekannten Gestalten, 2014 die Favoriten – Kennungen aus dem Bestiarium */
  readonly wildShapeForms: readonly string[];
  /** Tiergefährten, Vertraute, Beschwörungen und andere Begleiter */
  readonly companions: readonly Companion[];
  /** Kennungen gemerkter Kreaturen aus dem Bestiarium */
  readonly favoriteCreatureIds: readonly string[];
  readonly notes: CharacterNotes;
  /** Öffentliches Profil (Markdown) für die Gruppe */
  readonly profile: string;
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

export class CampaignEditionMismatchError extends Error {
  constructor() {
    super('Charakter und Abenteuer folgen unterschiedlichen Regelversionen');
    this.name = 'CampaignEditionMismatchError';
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
    campaignId: null,
    build: input.build,
    state: freshCharacterState(input.hitPointMaximum),
    inventory: EMPTY_INVENTORY,
    spells: [],
    wildShapeForms: [],
    companions: [],
    favoriteCreatureIds: [],
    notes: EMPTY_NOTES,
    profile: '',
    portraitUpdatedAt: null,
    createdAt: input.now,
    updatedAt: input.now,
    version: 0,
  };
}

export function withNotes(character: Character, notes: CharacterNotes, now: Date): Character {
  return { ...character, notes, updatedAt: now };
}

export function withProfile(character: Character, profile: string, now: Date): Character {
  return { ...character, profile: characterProfile(profile), updatedAt: now };
}

/** Der Besitzer bringt seinen Charakter in ein Abenteuer, in dem er mitspielt; die Regelversion muss passen. */
export function joinCampaign(
  character: Character,
  campaign: Campaign,
  change: { readonly actorId: UserId; readonly now: Date },
): Character {
  assertOwnedBy(character, change.actorId, 'joinCampaign');
  requireRole(campaign, change.actorId);
  if (campaign.edition !== character.edition) {
    throw new CampaignEditionMismatchError();
  }
  return { ...character, campaignId: campaign.id, updatedAt: change.now };
}

export function leaveCampaign(character: Character, now: Date): Character {
  return { ...character, campaignId: null, updatedAt: now };
}

export function withInventory(character: Character, inventory: Inventory, now: Date): Character {
  return { ...character, inventory, updatedAt: now };
}

export function withSpells(character: Character, spells: readonly CharacterSpell[], now: Date): Character {
  return { ...character, spells, updatedAt: now };
}

export function withWildShapeForms(character: Character, forms: readonly string[], now: Date): Character {
  return { ...character, wildShapeForms: forms, updatedAt: now };
}

export function withCompanions(character: Character, companions: readonly Companion[], now: Date): Character {
  return { ...character, companions, updatedAt: now };
}

export function withFavoriteCreatures(
  character: Character,
  favoriteCreatureIds: readonly string[],
  now: Date,
): Character {
  return { ...character, favoriteCreatureIds, updatedAt: now };
}

export function withState(character: Character, state: CharacterState, now: Date): Character {
  return { ...character, state, updatedAt: now };
}

/** Ein geänderter Aufbau (Bearbeiten, Stufenaufstieg): Die aktuellen TP wandern mit dem Maximum mit. */
export function withBuild(
  character: Character,
  change: {
    readonly name: string;
    readonly build: CharacterBuild;
    readonly hitPointMaximum: { readonly before: number; readonly after: number };
  },
  now: Date,
): Character {
  const { before, after } = change.hitPointMaximum;
  const hitPoints = Math.min(after, Math.max(0, character.state.hitPoints + after - before));
  return {
    ...character,
    name: characterName(change.name),
    build: change.build,
    state: { ...character.state, hitPoints },
    updatedAt: now,
  };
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
