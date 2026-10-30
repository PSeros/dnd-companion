import type { RestKind } from './restKind';

export const RECHARGE_TRIGGERS = ['shortRest', 'longRest', 'dawn'] as const;
/** `shortRest` = nach einer kurzen oder langen Rast, `longRest` = nur nach einer langen Rast */
export type RechargeTrigger = (typeof RECHARGE_TRIGGERS)[number];

export interface Recharge {
  readonly on: RechargeTrigger;
  /** Wie viele verbrauchte Anwendungen zurückkommen */
  readonly amount: number | 'all';
}

interface PoolBase {
  readonly id: string;
  readonly maximum: number;
  readonly recharges: readonly Recharge[];
}

/** Etwas, das sich verbraucht und wieder auflädt: Zauberplätze, Paktplätze oder Merkmale wie Kampfrausch. */
export type ResourcePool =
  | (PoolBase & { readonly kind: 'spellSlot'; readonly slotLevel: number })
  | (PoolBase & { readonly kind: 'pactMagic'; readonly slotLevel: number })
  | (PoolBase & { readonly kind: 'feature'; readonly name: string });

/** Verbrauchte Anwendungen pro Pool-ID; gespeichert wird der Verbrauch, damit ein neues Maximum ihn nicht verfälscht. */
export type ResourceUsage = Readonly<Record<string, number>>;

export class NotEnoughResourceError extends Error {
  constructor(poolId: string) {
    super(`Nicht genug Anwendungen übrig: ${poolId}`);
    this.name = 'NotEnoughResourceError';
  }
}

export class ResourcePoolNotFoundError extends Error {
  constructor(poolId: string) {
    super(`Keine solche Ressource: ${poolId}`);
    this.name = 'ResourcePoolNotFoundError';
  }
}

export function findPool(pools: readonly ResourcePool[], poolId: string): ResourcePool {
  const pool = pools.find((candidate) => candidate.id === poolId);
  if (pool === undefined) {
    throw new ResourcePoolNotFoundError(poolId);
  }
  return pool;
}

export function usedOf(pool: ResourcePool, usage: ResourceUsage): number {
  return Math.min(pool.maximum, usage[pool.id] ?? 0);
}

export function remainingOf(pool: ResourcePool, usage: ResourceUsage): number {
  return pool.maximum - usedOf(pool, usage);
}

export function spendResource(pool: ResourcePool, usage: ResourceUsage, amount: number): ResourceUsage {
  if (amount > remainingOf(pool, usage)) {
    throw new NotEnoughResourceError(pool.id);
  }
  return { ...usage, [pool.id]: usedOf(pool, usage) + amount };
}

export function regainResource(pool: ResourcePool, usage: ResourceUsage, amount: number): ResourceUsage {
  return { ...usage, [pool.id]: Math.max(0, usedOf(pool, usage) - amount) };
}

export interface RestoredResource {
  readonly poolId: string;
  readonly amount: number;
}

export interface RechargeOutcome {
  readonly usage: ResourceUsage;
  readonly restored: readonly RestoredResource[];
}

const TRIGGERED_BY: Readonly<Record<RestKind | 'dawn', readonly RechargeTrigger[]>> = {
  shortRest: ['shortRest'],
  longRest: ['shortRest', 'longRest'],
  dawn: ['dawn'],
};

export function rechargeResources(
  pools: readonly ResourcePool[],
  usage: ResourceUsage,
  event: RestKind | 'dawn',
): RechargeOutcome {
  return pools.reduce<RechargeOutcome>(
    (outcome, pool) => {
      const amount = Math.min(usedOf(pool, outcome.usage), rechargeAmount(pool, TRIGGERED_BY[event]));
      return amount === 0
        ? outcome
        : {
            usage: regainResource(pool, outcome.usage, amount),
            restored: [...outcome.restored, { poolId: pool.id, amount }],
          };
    },
    { usage, restored: [] },
  );
}

function rechargeAmount(pool: ResourcePool, triggers: readonly RechargeTrigger[]): number {
  const matching = pool.recharges.filter((recharge) => triggers.includes(recharge.on));
  return matching.some((recharge) => recharge.amount === 'all')
    ? pool.maximum
    : matching.reduce((sum, recharge) => sum + (recharge.amount === 'all' ? 0 : recharge.amount), 0);
}
