import type { Ability } from '../abilities/abilityScore';
import type { ClassDescription } from '../compendium/classDescription';
import type { Feature, SpellsChoiceSource } from '../compendium/feature';
import type { GrantedSpell } from '../compendium/entryMechanics';
import { SPELLCASTING_CLASSES, type SpellcastingClass } from '../compendium/spell';
import type { SpellSource } from '../sheet/sheetInput';
import type { ChoicePick } from './characterBuild';

/**
 * Eine Zauberwahl (Eingeweihter der Magie) steht wie jede Wahl als Liste von Picks im Aufbau: die Liste
 * (`list:cleric`), das Attribut (`ability:wisdom`) und die Zauber mit ihrer Kompendium-Kennung und ihrem Grad.
 */
const LIST_PREFIX = 'list:';
const ABILITY_PREFIX = 'ability:';

/** Das Attribut zum Zauberwirken je Klassenliste */
export const SPELL_LIST_ABILITIES: Readonly<Record<SpellcastingClass, Ability>> = {
  bard: 'charisma',
  cleric: 'wisdom',
  druid: 'wisdom',
  paladin: 'charisma',
  ranger: 'wisdom',
  sorcerer: 'charisma',
  warlock: 'charisma',
  wizard: 'intelligence',
};

export interface SpellChoice {
  readonly list: SpellcastingClass | null;
  /** Gewählt oder, wenn die Wahl keins verlangt, das der Liste */
  readonly ability: Ability | null;
  readonly cantrips: readonly ChoicePick[];
  readonly spells: readonly ChoicePick[];
}

export function listPick(list: SpellcastingClass): ChoicePick {
  return { id: `${LIST_PREFIX}${list}`, name: list };
}

export function abilityPick(ability: Ability): ChoicePick {
  return { id: `${ABILITY_PREFIX}${ability}`, name: ability };
}

export function spellPick(spell: { readonly id: string; readonly name: string; readonly level: number }): ChoicePick {
  return { id: spell.id, name: spell.name, level: spell.level };
}

export function isSpellPick(pick: ChoicePick): boolean {
  return pick.level !== undefined;
}

export function spellChoiceOf(source: SpellsChoiceSource, picks: readonly ChoicePick[]): SpellChoice {
  const list = SPELLCASTING_CLASSES.find((key) => picks.some(({ id }) => id === `${LIST_PREFIX}${key}`)) ?? null;
  const chosen = picks.find(({ id }) => id.startsWith(ABILITY_PREFIX))?.id.slice(ABILITY_PREFIX.length);
  const ability =
    source.abilities === null
      ? list === null
        ? null
        : SPELL_LIST_ABILITIES[list]
      : (source.abilities.find((candidate) => candidate === chosen) ?? null);
  return {
    list,
    ability,
    cantrips: picks.filter(({ level }) => level === 0),
    spells: picks.filter(({ level }) => level !== undefined && level > 0),
  };
}

/** So viele Picks gehören zur ganzen Wahl: Liste, Attribut (wenn verlangt), Zaubertricks und Zauber */
export function spellChoiceSize(source: SpellsChoiceSource): number {
  return 1 + (source.abilities === null ? 0 : 1) + source.cantrips + source.spells;
}

export function spellChoiceComplete(source: SpellsChoiceSource, picks: readonly ChoicePick[]): boolean {
  const choice = spellChoiceOf(source, picks);
  return (
    choice.list !== null &&
    choice.ability !== null &&
    choice.cantrips.length === source.cantrips &&
    choice.spells.length === source.spells &&
    choice.spells.every(({ level }) => level === source.spellLevel)
  );
}

/** Die gewählten Zauber als Gewährtes des Merkmals: Zaubertricks beliebig oft, Zauber einmal je lange Rast */
export function withChosenSpells(feature: Feature, picks: readonly ChoicePick[]): Feature {
  if (feature.choice?.source.kind !== 'spells') {
    return feature;
  }
  const choice = spellChoiceOf(feature.choice.source, picks);
  const granted: GrantedSpell[] = [
    ...choice.cantrips.map(({ name }) => ({ name, uses: 'atWill' as const, recharge: 'longRest' as const })),
    ...choice.spells.map(({ name }) => ({ name, uses: 1, recharge: 'longRest' as const })),
  ];
  const { grants } = feature.mechanics;
  return granted.length === 0
    ? feature
    : {
        ...feature,
        mechanics: { ...feature.mechanics, grants: { ...grants, spells: [...grants.spells, ...granted] } },
      };
}

/** SG und Angriff einer Zauberwahl: „Eingeweihter der Magie (Kleriker)“ mit dem Attribut der Wahl; null ohne Wahl */
export function spellSourceOf(
  feature: Feature,
  context: {
    readonly picks: readonly ChoicePick[];
    readonly classes: readonly Pick<ClassDescription, 'key' | 'name'>[];
  },
): SpellSource | null {
  const source = feature.choice?.source;
  if (source?.kind !== 'spells') {
    return null;
  }
  const { list, ability } = spellChoiceOf(source, context.picks);
  const listName = context.classes.find(({ key }) => key === list)?.name;
  return ability === null
    ? null
    : { name: listName === undefined ? feature.name : `${feature.name} (${listName})`, ability };
}
