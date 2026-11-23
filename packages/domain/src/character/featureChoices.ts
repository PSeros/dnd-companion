import { type ClassTable, classTableValue } from '../compendium/classDescription';
import { ABILITIES, type Ability } from '../abilities/abilityScore';
import type { ChoiceCount, ChoiceSource, Feature, FeatureChoice, SpellsChoiceSource } from '../compendium/feature';
import { type Skill, SKILLS } from '../proficiency/skill';
import { SPELLCASTING_CLASSES as SPELL_LIST_KEYS, type SpellcastingClass } from '../compendium/spell';
import type { CharacterBuild, ChoicePick, FeatureSelection } from './characterBuild';
import type { CharacterFeatureGroup } from './characterFeatures';
import { featureLevel, type ResolvedBuild, savingThrowProficienciesOf, skillProficienciesOf } from './resolvedBuild';
import { abilityPick, listPick, spellChoiceComplete, spellChoiceSize } from './spellChoice';

/** Ein Merkmal mit Wahl, so wie es auf der erreichten Stufe dasteht */
export interface ChoiceDemand {
  readonly feature: Feature;
  readonly group: CharacterFeatureGroup;
  readonly choice: FeatureChoice;
  /** Wie viele es auf der erreichten Stufe sein dürfen */
  readonly count: number;
  readonly picks: readonly ChoicePick[];
  /** Was zur Wahl steht – ohne das, was andere Merkmale schon gewählt haben (kein Kampfstil doppelt) */
  readonly options: readonly ChoicePick[];
  /**
   * Dasselbe ohne Einschränkung („Auch andere“): ohne Namensliste und Stufengrenze, alle Talente, alle Fertigkeiten.
   * Enthält `options`.
   */
  readonly widerOptions: readonly ChoicePick[];
}

export function choiceDemands(resolved: ResolvedBuild): ChoiceDemand[] {
  return resolved.features.flatMap(({ group, feature }) => {
    const { choice } = feature;
    if (choice === null) {
      return [];
    }
    const level = featureLevel(resolved, feature);
    const taken = new Set(
      resolved.build.featureChoices
        .filter((selection) => selection.featureId !== feature.id)
        .flatMap((selection) => selection.picks.map(({ id }) => id)),
    );
    const open = (option: ChoicePick) => !taken.has(option.id);
    const context = { resolved, level, featureId: feature.id };
    return [
      {
        feature,
        group,
        choice,
        count:
          choice.source.kind === 'spells'
            ? spellChoiceSize(choice.source)
            : countAt(choice.count, { level, table: tableOf(resolved, feature) }),
        picks: picksOf(resolved.build, feature.id),
        options: optionsOf(choice.source, context).filter(open),
        widerOptions: widerOptionsOf(choice.source, context).filter(open),
      },
    ];
  });
}

/**
 * So viele wie erlaubt (oder alle, die es gibt), jede aus der Auswahl; auch über „Auch andere“ gewählt. Eine Zauberwahl
 * zählt ihre Zauber nach Grad, die Liste der Zauber prüft sie nicht (wie „Auch Zauber anderer Klassen“).
 */
export function choiceComplete(demand: ChoiceDemand): boolean {
  if (demand.choice.source.kind === 'spells') {
    return demand.picks.length <= demand.count && spellChoiceComplete(demand.choice.source, demand.picks);
  }
  const allowed = new Set(demand.widerOptions.map(({ id }) => id));
  const { length } = demand.picks;
  return (
    length >= Math.min(demand.count, demand.options.length) &&
    length <= demand.count &&
    demand.picks.every((pick) => allowed.has(pick.id))
  );
}

export function picksOf(build: CharacterBuild, featureId: string): readonly ChoicePick[] {
  return build.featureChoices.find((selection) => selection.featureId === featureId)?.picks ?? [];
}

/** Ersetzt die Wahl eines Merkmals; ohne Picks fällt sie ganz weg. */
export function withSelection(build: CharacterBuild, selection: FeatureSelection): CharacterBuild {
  const others = build.featureChoices.filter((entry) => entry.featureId !== selection.featureId);
  return { ...build, featureChoices: selection.picks.length === 0 ? others : [...others, selection] };
}

/** Nach einer zurückgenommenen Stufe: Was über die erlaubte Zahl geht oder zu keinem Merkmal mehr gehört, fällt weg. */
export function trimmedChoices(resolved: ResolvedBuild): CharacterBuild {
  const demands = choiceDemands(resolved);
  const featureChoices = resolved.build.featureChoices.flatMap((selection) => {
    const demand = demands.find(({ feature }) => feature.id === selection.featureId);
    return demand === undefined ? [] : [{ ...selection, picks: selection.picks.slice(0, demand.count) }];
  });
  return { ...resolved.build, featureChoices };
}

function countAt(count: ChoiceCount, context: { readonly level: number; readonly table: ClassTable | null }): number {
  switch (count.kind) {
    case 'fixed':
      return count.count;
    case 'column':
      return context.table === null ? 0 : (classTableValue(context.table, count.column, context.level) ?? 0);
    case 'steps':
      return count.steps.findLast(([fromLevel]) => context.level >= fromLevel)?.[1] ?? 0;
  }
}

function tableOf(resolved: ResolvedBuild, feature: Feature): ClassTable | null {
  return resolved.classes.find(({ details }) => details?.key === feature.characterClass)?.details?.table ?? null;
}

interface OptionsContext {
  readonly resolved: ResolvedBuild;
  readonly level: number;
  /** Das wählende Merkmal: Seine eigenen Fertigkeiten bleiben wählbar. */
  readonly featureId: string;
}

function optionsOf(source: ChoiceSource, context: OptionsContext): ChoicePick[] {
  const { resolved, level } = context;
  switch (source.kind) {
    case 'options':
      return resolved.catalog.features
        .filter(
          (feature) =>
            feature.kind !== 'feat' &&
            feature.origin === source.origin &&
            (source.names === null || source.names.includes(feature.name)) &&
            (feature.level ?? 0) <= level,
        )
        .map(pickOf);
    case 'feats':
      return resolved.catalog.features
        .filter((feature) => feature.kind === 'feat' && feature.featCategory === source.category)
        .map(pickOf);
    case 'expertise':
      return skillProficienciesOf(resolved).map(skillPick);
    case 'skills':
      return untrainedSkills(source.from ?? SKILLS, context).map(skillPick);
    case 'savingThrows':
      return untrainedSaves(source.from ?? ABILITIES, context).map(savePick);
    case 'spells':
      return spellListOptions(source, context);
  }
}

function widerOptionsOf(source: ChoiceSource, context: OptionsContext): ChoicePick[] {
  const { resolved } = context;
  switch (source.kind) {
    case 'options':
      return resolved.catalog.features
        .filter((feature) => feature.kind !== 'feat' && feature.origin === source.origin)
        .map(pickOf);
    case 'feats':
      return resolved.catalog.features.filter((feature) => feature.kind === 'feat').map(pickOf);
    case 'expertise':
      return SKILLS.map(skillPick);
    case 'skills':
      return untrainedSkills(SKILLS, context).map(skillPick);
    case 'savingThrows':
      return untrainedSaves(ABILITIES, context).map(savePick);
    case 'spells':
      return spellListOptions(source, context);
  }
}

/** Die Listen (beim Herkunftstalent nur die des Hintergrunds) und, wo verlangt, die Attribute */
function spellListOptions(source: SpellsChoiceSource, context: OptionsContext): ChoicePick[] {
  const preset = presetListOf(context);
  const lists = preset === null ? source.lists : source.lists.filter((list) => list === preset);
  return [...lists.map(listPick), ...(source.abilities ?? []).map(abilityPick)];
}

/** Ein Hintergrund nennt das Herkunftstalent mit seiner Liste: „Eingeweihter der Magie (Kleriker)“ */
function presetListOf(context: OptionsContext): SpellcastingClass | null {
  const { resolved, featureId } = context;
  const feature = resolved.features.find((owned) => owned.feature.id === featureId)?.feature;
  const label = resolved.background?.feat?.match(/^(.+?)\s*\((.+)\)$/);
  if (feature === undefined || label?.[1] !== feature.name) {
    return null;
  }
  const key = resolved.catalog.classes.find(({ name }) => name === label[2])?.key;
  return SPELL_LIST_KEYS.find((list) => list === key) ?? null;
}

/** Was die Klasse oder ein anderes Merkmal schon an Rettungswürfen übt, steht nicht noch einmal zur Wahl. */
function untrainedSaves(candidates: readonly Ability[], context: OptionsContext): Ability[] {
  const own = new Set(picksOf(context.resolved.build, context.featureId).map(({ id }) => id));
  const trained = new Set(savingThrowProficienciesOf(context.resolved).filter((ability) => !own.has(ability)));
  return candidates.filter((ability) => !trained.has(ability));
}

function savePick(ability: Ability): ChoicePick {
  return { id: ability, name: ability };
}

/** Was der Charakter schon anders geübt hat, steht nicht noch einmal zur Wahl. */
function untrainedSkills(candidates: readonly Skill[], context: OptionsContext): Skill[] {
  const own = new Set(picksOf(context.resolved.build, context.featureId).map(({ id }) => id));
  const trained = new Set(skillProficienciesOf(context.resolved).filter((skill) => !own.has(skill)));
  return candidates.filter((skill) => !trained.has(skill));
}

function skillPick(skill: Skill): ChoicePick {
  return { id: skill, name: skill };
}

function pickOf(feature: Feature): ChoicePick {
  return { id: feature.id, name: feature.name };
}
