import type { MonsterSummary } from '@dnd/application';
import { type SummonAction, summonMaximum } from '@dnd/domain';
import { creatureTile, type FormTileModel } from '../wildShape/wildShapePresenter';
import { castLevelOf, type CastOption } from './castOptions';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export type SummonTileModel = FormTileModel & { readonly challengeRating: number };

/** Was der Dialog zum Beschwören braucht: die Kreaturen nach Namen und die Regel, wie viele kommen */
export interface SummonModel {
  readonly creatures: readonly SummonTileModel[];
  readonly action: SummonAction;
}

export function summonModelOf(
  action: SummonAction,
  context: { readonly summons: readonly MonsterSummary[]; readonly t: Translate },
): SummonModel {
  return {
    creatures: context.summons
      .map((creature) => ({ ...creatureTile(creature, context.t), challengeRating: creature.challengeRating }))
      .toSorted((a, b) => a.name.localeCompare(b.name, 'de')),
    action,
  };
}

interface SummonChoice {
  readonly level: number;
  readonly option: CastOption | undefined;
  readonly creatureId: string | null;
}

/** Wie viele Wesen der gewählte Platz erlaubt; nach Herausforderungsgrad hängt das an der gewählten Kreatur. */
export function summonMaximumOf(summon: SummonModel | null, choice: SummonChoice): number {
  if (summon === null) {
    return 0;
  }
  const creature = summon.creatures.find(({ id }) => id === choice.creatureId);
  return summonMaximum(summon.action, {
    cast: castLevelOf(choice.level, choice.option),
    challengeRating: creature?.challengeRating ?? null,
  });
}

/** Was der gewählte Platz rufen kann: bei Tiere beschwören nur Tiere bis zum erreichten Herausforderungsgrad */
export function summonableCreatures(
  summon: SummonModel | null,
  choice: Omit<SummonChoice, 'creatureId'>,
): readonly SummonTileModel[] {
  return (summon?.creatures ?? []).filter(
    (creature) => summonMaximumOf(summon, { ...choice, creatureId: creature.id }) > 0,
  );
}
