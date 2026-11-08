import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import { type EntryMechanics, hasEntryMechanics } from './entryMechanics';

export const SPELL_SCHOOLS = [
  'abjuration',
  'conjuration',
  'divination',
  'enchantment',
  'evocation',
  'illusion',
  'necromancy',
  'transmutation',
] as const;
export type SpellSchool = (typeof SPELL_SCHOOLS)[number];

export const SPELLCASTING_CLASSES = [
  'bard',
  'cleric',
  'druid',
  'paladin',
  'ranger',
  'sorcerer',
  'warlock',
  'wizard',
] as const;
export type SpellcastingClass = (typeof SPELLCASTING_CLASSES)[number];

export const MAX_SPELL_LEVEL = 9;

export interface SpellComponents {
  readonly verbal: boolean;
  readonly somatic: boolean;
  /** Beschreibung der Materialkomponente, null = keine */
  readonly material: string | null;
}

export interface Spell {
  /** Global eindeutig: `${edition}:${slug}` (Homebrew: `homebrew:${slug}`) */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  /** 0 = Zaubertrick */
  readonly level: number;
  readonly school: SpellSchool;
  readonly ritual: boolean;
  readonly concentration: boolean;
  readonly castingTime: string;
  readonly range: string;
  readonly components: SpellComponents;
  readonly duration: string;
  readonly classes: readonly SpellcastingClass[];
  /** Markdown */
  readonly description: string;
  /** Markdown, null = keine Verstärkung auf höheren Graden */
  readonly higherLevels: string | null;
  /** Leer: Der Zauber wirkt nur als Text. */
  readonly mechanics: EntryMechanics;
}

/** Ersetzt ein Paket nur den Text eines SRD-Zaubers gleicher Kennung, behält es dessen Wirkung. */
export function keepingSpellMechanics(base: readonly Spell[], combined: readonly Spell[]): Spell[] {
  const keyOf = (spell: Spell) => `${spell.edition}:${spell.slug}`;
  const originals = new Map(
    base.filter((spell) => hasEntryMechanics(spell.mechanics)).map((spell) => [keyOf(spell), spell]),
  );
  return combined.map((spell) => {
    const original = originals.get(keyOf(spell));
    return original === undefined || hasEntryMechanics(spell.mechanics)
      ? spell
      : { ...spell, mechanics: original.mechanics };
  });
}

/** Komponenten in der Schreibweise des Regelwerks: „V, G, M (eine Prise Schwefel)“ */
export function parseSpellComponents(value: string): SpellComponents {
  const open = value.indexOf('(');
  const codes = (open === -1 ? value : value.slice(0, open)).split(',').map((code) => code.trim());
  const material = open === -1 ? '' : value.slice(open + 1, value.lastIndexOf(')')).trim();
  return { verbal: codes.includes('V'), somatic: codes.includes('G'), material: codes.includes('M') ? material : null };
}
