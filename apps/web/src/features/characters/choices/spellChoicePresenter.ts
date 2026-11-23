import {
  type Ability,
  abilityPick,
  type ChoiceDemand,
  type ChoicePick,
  type FeatureSelection,
  isSpellPick,
  listPick,
  SPELLCASTING_CLASSES,
  type SpellcastingClass,
  spellChoiceOf,
  spellPick,
  type SpellsChoiceSource,
} from '@dnd/domain';
import type { SpellOption } from '../spells/PrepareSpellsDialog';

/** Was der Abschnitt einer Zauberwahl zeigt: Listen, Attribute und die gewählten Zauber */
export interface SpellChoiceModel {
  readonly source: SpellsChoiceSource;
  readonly lists: readonly SpellcastingClass[];
  readonly abilities: readonly Ability[];
  readonly list: SpellcastingClass | null;
  readonly ability: Ability | null;
  readonly cantrips: readonly ChoicePick[];
  readonly spells: readonly ChoicePick[];
}

export function spellChoiceModel(demand: ChoiceDemand): SpellChoiceModel | null {
  const { source } = demand.choice;
  if (source.kind !== 'spells') {
    return null;
  }
  const ids = new Set(demand.options.map(({ id }) => id));
  const chosen = spellChoiceOf(source, demand.picks);
  return {
    source,
    lists: SPELLCASTING_CLASSES.filter((list) => ids.has(listPick(list).id)),
    abilities: (source.abilities ?? []).filter((ability) => ids.has(abilityPick(ability).id)),
    ...chosen,
    ability: source.abilities === null ? null : chosen.ability,
  };
}

/** Eine andere Liste: Was aus der alten gewählt war, fällt weg; das Attribut bleibt. */
export function withList(demand: ChoiceDemand, list: SpellcastingClass): FeatureSelection {
  const ability = demand.picks.filter(({ id }) => id === abilityPickOf(demand)?.id);
  return { featureId: demand.feature.id, picks: [listPick(list), ...ability] };
}

export function withAbility(demand: ChoiceDemand, ability: Ability): FeatureSelection {
  const others = demand.picks.filter((pick) => pick.id !== abilityPickOf(demand)?.id);
  return { featureId: demand.feature.id, picks: [...others, abilityPick(ability)] };
}

function abilityPickOf(demand: ChoiceDemand): ChoicePick | undefined {
  const { source } = demand.choice;
  if (source.kind !== 'spells' || source.abilities === null) {
    return undefined;
  }
  const ids = new Set(source.abilities.map((ability) => abilityPick(ability).id));
  return demand.picks.find(({ id }) => ids.has(id));
}

/** Ein Klick wählt den Zauber oder hebt die Wahl auf; über die erlaubte Zahl seines Grades hinaus geht nichts. */
export function toggledSpell(demand: ChoiceDemand, spell: SpellOption): FeatureSelection {
  const featureId = demand.feature.id;
  if (demand.picks.some(({ id }) => id === spell.id)) {
    return { featureId, picks: demand.picks.filter(({ id }) => id !== spell.id) };
  }
  return isFull(demand, spell.level)
    ? { featureId, picks: demand.picks }
    : { featureId, picks: [...demand.picks, spellPick(spell)] };
}

export function isFull(demand: ChoiceDemand, level: number): boolean {
  const { source } = demand.choice;
  if (source.kind !== 'spells') {
    return true;
  }
  const limit = level === 0 ? source.cantrips : source.spells;
  return demand.picks.filter((pick) => isSpellPick(pick) && (pick.level === 0) === (level === 0)).length >= limit;
}

/**
 * Was zur Wahl steht: Zauber des Grades aus der gewählten Liste, mit `wide` aus allen Listen; Gewähltes bleibt
 * sichtbar. Ohne Liste gibt es noch nichts.
 */
export function offeredSpells(
  model: SpellChoiceModel,
  input: { readonly spells: readonly SpellOption[]; readonly level: number; readonly wide: boolean },
): readonly SpellOption[] {
  const { list } = model;
  if (list === null) {
    return [];
  }
  const chosen = new Set([...model.cantrips, ...model.spells].map(({ id }) => id));
  return input.spells.filter(
    (spell) => spell.level === input.level && (input.wide || spell.classes.includes(list) || chosen.has(spell.id)),
  );
}
