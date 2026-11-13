import type { InventoryView } from '@dnd/application';
import {
  type CharacterState,
  type DerivedSheet,
  type Edition,
  finishLongRest,
  type HitDie,
  type Inventory,
  rechargeResources,
  type RegainedHitDice,
  type ResourcePool,
  type RestContext,
  type RestoredResource,
  rulesetFor,
} from '@dnd/domain';

import { type ItemRestRow, itemRestRows } from './itemRestPreview';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Eine Zeile „Das kommt zurück“: vorher → nachher */
export interface RestGain {
  readonly id: string;
  readonly label: string;
  readonly before: number;
  readonly after: number;
}

export interface HitDiceRow {
  readonly die: HitDie;
  readonly remaining: number;
  readonly total: number;
}

/** Alles, was der Rast-Dialog zum Anzeigen braucht – als einfache Daten für den Client */
export interface RestPreview {
  readonly hitPoints: number;
  readonly hitPointMaximum: number;
  readonly constitutionModifier: number;
  readonly hitDice: readonly HitDiceRow[];
  readonly shortRest: readonly RestGain[];
  /** null: Bei 0 TP gibt es keine lange Rast */
  readonly longRest: readonly RestGain[] | null;
  /** Gegenstände, die aufladen; Morgengrauen läuft mit der langen Rast. */
  readonly items: { readonly shortRest: readonly ItemRestRow[]; readonly longRest: readonly ItemRestRow[] };
}

export function restPreview(
  character: { readonly edition: Edition; readonly state: CharacterState; readonly inventory: Inventory },
  sheets: { readonly sheet: DerivedSheet; readonly inventory: InventoryView },
  t: Translate,
): RestPreview {
  const { state } = character;
  const { sheet } = sheets;
  const context: RestContext = {
    ruleset: rulesetFor(character.edition),
    resources: sheet.resources.map(({ pool }) => pool),
    hitDice: sheet.hitDice,
    hitPointMaximum: sheet.hitPoints.maximum,
  };
  return {
    hitPoints: state.hitPoints,
    hitPointMaximum: sheet.hitPoints.maximum,
    constitutionModifier: sheet.abilities.constitution.modifier,
    hitDice: sheet.hitDice.map(({ die, total }) => ({ die, total, remaining: total - (state.hitDiceSpent[die] ?? 0) })),
    shortRest: resourceGains(context, state, t),
    longRest: state.hitPoints === 0 ? null : longRestGains(state, context, t),
    items: {
      shortRest: itemRestRows(character.inventory, sheets.inventory, 'shortRest'),
      longRest: itemRestRows(character.inventory, sheets.inventory, 'longRest'),
    },
  };
}

function resourceGains(context: RestContext, state: CharacterState, t: Translate): RestGain[] {
  const { restored } = rechargeResources(context.resources, state.resourcesUsed, 'shortRest');
  return restoredPools(restored, { state, context }, t);
}

/** Reihenfolge wie auf dem Bogen: TP, temporäre TP, Trefferwürfel, Plätze und Ressourcen, Erschöpfung */
function longRestGains(state: CharacterState, context: RestContext, t: Translate): RestGain[] {
  const { summary } = finishLongRest(state, context);
  const exhaustion: RestGain = {
    id: 'exhaustion',
    label: t('characters.rest.exhaustion'),
    before: state.exhaustion,
    after: state.exhaustion - summary.exhaustionRemoved,
  };
  return [
    ...hitPointGains(state, context, t),
    ...hitDiceGains(summary.hitDiceRegained, { state, context }, t),
    ...restoredPools(summary.resourcesRestored, { state, context }, t),
    exhaustion,
  ].filter((gain) => gain.before !== gain.after);
}

function hitPointGains(state: CharacterState, context: RestContext, t: Translate): RestGain[] {
  return [
    {
      id: 'hitPoints',
      label: t('characters.sheet.hitPoints'),
      before: state.hitPoints,
      after: context.hitPointMaximum,
    },
    {
      id: 'temporaryHitPoints',
      label: t('characters.rest.temporaryHitPoints'),
      before: state.temporaryHitPoints,
      after: 0,
    },
  ];
}

function hitDiceGains(
  regained: readonly RegainedHitDice[],
  rest: { readonly state: CharacterState; readonly context: RestContext },
  t: Translate,
): RestGain[] {
  return regained.map(({ die, amount }) => {
    const total = rest.context.hitDice.find((pool) => pool.die === die)?.total ?? 0;
    const remaining = total - (rest.state.hitDiceSpent[die] ?? 0);
    return {
      id: `hitDice:${die}`,
      label: t('characters.sheet.hitDice', { die }),
      before: remaining,
      after: remaining + amount,
    };
  });
}

function restoredPools(
  restored: readonly RestoredResource[],
  rest: { readonly state: CharacterState; readonly context: RestContext },
  t: Translate,
): RestGain[] {
  return restored.flatMap(({ poolId, amount }) => {
    const pool = rest.context.resources.find((candidate) => candidate.id === poolId);
    return pool === undefined ? [] : [poolGain(pool, { state: rest.state, amount }, t)];
  });
}

function poolGain(
  pool: ResourcePool,
  restored: { readonly state: CharacterState; readonly amount: number },
  t: Translate,
): RestGain {
  const before = pool.maximum - Math.min(pool.maximum, restored.state.resourcesUsed[pool.id] ?? 0);
  return { id: pool.id, label: poolLabel(pool, t), before, after: before + restored.amount };
}

function poolLabel(pool: ResourcePool, t: Translate): string {
  if (pool.kind === 'feature') {
    return pool.name;
  }
  const grade = t('characters.sheet.slotLevel', { level: pool.slotLevel });
  return pool.kind === 'pactMagic'
    ? t('characters.sheet.pactSlots', { grade })
    : t('characters.rest.spellSlots', { grade });
}

/** Was die eingetippten Trefferwürfel heilen: je Wurf + KON, mindestens 0, bis zum Maximum */
export function hitPointsAfterHitDice(
  preview: Pick<RestPreview, 'hitPoints' | 'hitPointMaximum' | 'constitutionModifier'>,
  rolls: readonly number[],
): number {
  const healed = rolls.reduce((sum, rolled) => sum + Math.max(0, rolled + preview.constitutionModifier), 0);
  return Math.min(preview.hitPointMaximum, preview.hitPoints + healed);
}
