import type { SpellPreparationMode } from '../compendium/classDescription';

/** Verweis auf einen Zauber des Kompendiums; Name und Grad halten, falls der Eintrag später fehlt. */
export interface SpellReference {
  readonly id: string;
  readonly name: string;
  /** 0 = Zaubertrick */
  readonly level: number;
}

/** Ein Zauber, den der Charakter für eine seiner Klassen kennt, vorbereitet hat oder in seinem Zauberbuch führt */
export interface CharacterSpell {
  readonly spell: SpellReference;
  /** Name der Klasse im Aufbau – bei Klassenkombinationen bestimmt sie Attribut und Höchstzahl. */
  readonly className: string;
  /** Nur bei Zauberbüchern: aus dem Buch vorbereitet. Sonst ist jeder Eintrag bekannt bzw. vorbereitet. */
  readonly prepared: boolean;
  /** Immer vorbereitet (Domäne, Schwur, Talent) – zählt nicht zur Höchstzahl. */
  readonly alwaysPrepared: boolean;
}

export interface SpellKey {
  readonly spellId: string;
  readonly className: string;
}

export class DuplicateSpellError extends Error {
  constructor(name: string) {
    super(`Der Charakter hat den Zauber schon: ${name}`);
    this.name = 'DuplicateSpellError';
  }
}

export class CharacterSpellNotFoundError extends Error {
  constructor(spellId: string) {
    super(`Der Charakter hat den Zauber nicht: ${spellId}`);
    this.name = 'CharacterSpellNotFoundError';
  }
}

export class NotASpellcastingClassError extends Error {
  constructor(className: string) {
    super(`Der Charakter zaubert nicht als ${className}`);
    this.name = 'NotASpellcastingClassError';
  }
}

export function learnSpell(
  spells: readonly CharacterSpell[],
  learned: { readonly spell: SpellReference; readonly className: string },
): CharacterSpell[] {
  if (spells.some((entry) => matches(entry, { spellId: learned.spell.id, className: learned.className }))) {
    throw new DuplicateSpellError(learned.spell.name);
  }
  return [...spells, { ...learned, prepared: false, alwaysPrepared: false }];
}

export function forgetSpell(spells: readonly CharacterSpell[], key: SpellKey): CharacterSpell[] {
  findSpell(spells, key);
  return spells.filter((entry) => !matches(entry, key));
}

export function setSpellPrepared(
  spells: readonly CharacterSpell[],
  change: SpellKey & { readonly prepared: boolean },
): CharacterSpell[] {
  return updated(spells, change, { prepared: change.prepared });
}

export function setSpellAlwaysPrepared(
  spells: readonly CharacterSpell[],
  change: SpellKey & { readonly alwaysPrepared: boolean },
): CharacterSpell[] {
  return updated(spells, change, { alwaysPrepared: change.alwaysPrepared });
}

export function findSpell(spells: readonly CharacterSpell[], key: SpellKey): CharacterSpell {
  const found = spells.find((entry) => matches(entry, key));
  if (found === undefined) {
    throw new CharacterSpellNotFoundError(key.spellId);
  }
  return found;
}

/** Ohne Platz bereit: Zaubertricks, immer Vorbereitetes und alles außer nicht vorbereiteten Zauberbuch-Zaubern */
export function isSpellReady(entry: CharacterSpell, mode: SpellPreparationMode | null): boolean {
  return entry.spell.level === 0 || entry.alwaysPrepared || mode !== 'spellbook' || entry.prepared;
}

/** Was zur Höchstzahl der Klasse zählt: bei Zauberbüchern das Vorbereitete, sonst jeder Eintrag */
export function countsTowardSpellLimit(entry: CharacterSpell, mode: SpellPreparationMode | null): boolean {
  return entry.spell.level > 0 && !entry.alwaysPrepared && (mode !== 'spellbook' || entry.prepared);
}

function updated(
  spells: readonly CharacterSpell[],
  key: SpellKey,
  fields: Partial<Pick<CharacterSpell, 'prepared' | 'alwaysPrepared'>>,
): CharacterSpell[] {
  findSpell(spells, key);
  return spells.map((entry) => (matches(entry, key) ? { ...entry, ...fields } : entry));
}

function matches(entry: CharacterSpell, key: SpellKey): boolean {
  return entry.spell.id === key.spellId && entry.className === key.className;
}
