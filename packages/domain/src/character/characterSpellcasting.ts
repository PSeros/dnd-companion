import {
  type ClassTable,
  classTableValue,
  type SpellCount,
  type SpellPreparationMode,
} from '../compendium/classDescription';
import { SPELLCASTING_CLASSES, type SpellcastingClass } from '../compendium/spell';
import type { Ruleset } from '../ruleset/ruleset';
import type { DerivedSheet } from '../sheet/derivedSheet';
import type { SpellcastingClassLevel } from '../spellcasting/spellcastingProgression';
import { pactMagicSlots, spellSlotsForCasterLevel } from '../spellcasting/spellSlots';
import { type CharacterSpell, countsTowardSpellLimit } from './characterSpells';
import type { ClassDetails, ResolvedBuild, ResolvedClassLevels } from './resolvedBuild';

export interface SpellTally {
  readonly count: number;
  /** null = keine Höchstzahl bekannt (eigene Klasse im freien Modus) */
  readonly maximum: number | null;
}

/** Was eine zaubernde Klasse des Charakters an Zaubern hat und haben darf */
export interface SpellcastingClassSummary {
  readonly className: string;
  /** Die Zauberliste der Klasse im Kompendium; null bei eigenen Klassen */
  readonly spellList: SpellcastingClass | null;
  /** null bei eigenen Klassen: Sie führen ihre Zauber wie bekannte Zauber. */
  readonly mode: SpellPreparationMode | null;
  /** Höchster Grad, den die Klasse auf ihrer Stufe wirken kann; 0 = noch keine Plätze */
  readonly maxSpellLevel: number;
  readonly cantrips: SpellTally;
  readonly spells: SpellTally;
}

interface SummaryContext {
  readonly sheet: DerivedSheet;
  readonly spells: readonly CharacterSpell[];
  readonly ruleset: Ruleset;
}

export function spellcastingSummaries(resolved: ResolvedBuild, context: SummaryContext): SpellcastingClassSummary[] {
  return resolved.classes.flatMap((levels) => summaryOf(levels, context) ?? []);
}

/** Klassentabelle der Klasse: ohne eigene Grade erst einmal so hoch wie die eigenen Zauberplätze reichen */
export function maxSpellLevelOf(caster: SpellcastingClassLevel, ruleset: Ruleset): number {
  return caster.progression === 'pact'
    ? pactMagicSlots(caster.level).slotLevel
    : spellSlotsForCasterLevel(ruleset.casterLevel([caster])).length;
}

function summaryOf(levels: ResolvedClassLevels, context: SummaryContext): SpellcastingClassSummary | null {
  const { characterClass, details, level } = levels;
  const spellcasting = characterClass?.spellcasting ?? null;
  if (characterClass === null || spellcasting === null) {
    return null;
  }
  const mode = details?.spellPreparation?.mode ?? null;
  const own = context.spells.filter((entry) => entry.className === characterClass.name);
  const limits = limitsOf(details, { level, modifier: context.sheet.abilities[spellcasting.ability].modifier });
  return {
    className: characterClass.name,
    spellList: SPELLCASTING_CLASSES.find((key) => key === details?.key) ?? null,
    mode,
    maxSpellLevel: maxSpellLevelOf({ progression: spellcasting.progression, level }, context.ruleset),
    cantrips: { count: own.filter((entry) => entry.spell.level === 0).length, maximum: limits.cantrips },
    spells: { count: own.filter((entry) => countsTowardSpellLimit(entry, mode)).length, maximum: limits.spells },
  };
}

/** Ohne Kompendium-Klasse (freier Modus) gibt es keine Höchstzahlen. */
function limitsOf(
  details: ClassDetails | null,
  context: { readonly level: number; readonly modifier: number },
): { readonly cantrips: number | null; readonly spells: number | null } {
  const preparation = details?.spellPreparation ?? null;
  if (details === null || preparation === null) {
    return { cantrips: null, spells: null };
  }
  const { cantripsColumn } = preparation;
  return {
    cantrips: cantripsColumn === null ? 0 : classTableValue(details.table, cantripsColumn, context.level),
    spells: spellCountOf(preparation.spells, { ...context, table: details.table }),
  };
}

function spellCountOf(
  count: SpellCount,
  context: { readonly level: number; readonly table: ClassTable; readonly modifier: number },
): number | null {
  return count.kind === 'column'
    ? classTableValue(context.table, count.column, context.level)
    : Math.max(1, Math.floor(context.level / count.divisor) + context.modifier);
}
