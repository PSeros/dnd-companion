import { type ClassTable, classTableValue } from '../compendium/classDescription';
import type { ChoiceCount, ChoiceSource, Feature, FeatureChoice } from '../compendium/feature';
import type { CharacterBuild, ChoicePick, FeatureSelection } from './characterBuild';
import type { CharacterFeatureGroup } from './characterFeatures';
import { featureLevel, type ResolvedBuild, skillProficienciesOf } from './resolvedBuild';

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
    return [
      {
        feature,
        group,
        choice,
        count: countAt(choice.count, { level, table: tableOf(resolved, feature) }),
        picks: picksOf(resolved.build, feature.id),
        options: optionsOf(choice.source, { resolved, level }).filter((option) => !taken.has(option.id)),
      },
    ];
  });
}

/** So viele wie erlaubt (oder alle, die es gibt), jede aus der Auswahl */
export function choiceComplete(demand: ChoiceDemand): boolean {
  const allowed = new Set(demand.options.map(({ id }) => id));
  return (
    demand.picks.length === Math.min(demand.count, demand.options.length) &&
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

function optionsOf(
  source: ChoiceSource,
  context: { readonly resolved: ResolvedBuild; readonly level: number },
): ChoicePick[] {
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
      return skillProficienciesOf(resolved).map((skill) => ({ id: skill, name: skill }));
  }
}

function pickOf(feature: Feature): ChoicePick {
  return { id: feature.id, name: feature.name };
}
