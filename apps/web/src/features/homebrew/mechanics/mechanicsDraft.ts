import {
  ANY_NUMBER_OF_ALLIES,
  type ArmorCondition,
  type EffectChange,
  type EffectScaling,
  type EntryAction,
  type EntryGrants,
  type EntryMechanics,
  type EntryToggle,
  type FeatureData,
  type FeatureEffect,
  type FeatureUses,
  type HomebrewContent,
  type ItemAction,
  NO_ENTRY_MECHANICS,
  type ResourceCost,
} from '@dnd/domain';

/** Passive Werte mit gemeinsamer Bedingung: Jeder Baustein „Passiv“ ist eine Gruppe. */
export interface PassiveDraft {
  readonly when: ArmorCondition | null;
  readonly per: EffectScaling | null;
  readonly changes: readonly EffectChange[];
}

/** Was der Baukasten bearbeitet; Zauber nutzen nur `actions`. */
export interface MechanicsDraft {
  readonly actions: readonly EntryAction[];
  readonly passives: readonly PassiveDraft[];
  readonly uses: FeatureUses | null;
  readonly toggles: readonly EntryToggle[];
  readonly grants: EntryGrants;
  readonly cost: ResourceCost | null;
}

export const EMPTY_GRANTS: EntryGrants = { spells: [], savingThrows: [], skills: [] };

export const EMPTY_MECHANICS_DRAFT: MechanicsDraft = {
  actions: [],
  passives: [],
  uses: null,
  toggles: [],
  grants: EMPTY_GRANTS,
  cost: null,
};

export const ACTION_KINDS = ['effect', 'heal', 'temporaryHitPoints', 'removeConditions', 'summon'] as const;
export type ActionKind = (typeof ACTION_KINDS)[number];

const ONE_ALLY = { allies: 1, perSlotAbove: 0 } as const;

/** So beginnt ein neuer Baustein: eine Minute mit Konzentration, ein Verbündeter, eingetippte Beträge */
export const NEW_ACTIONS: Readonly<Record<ActionKind, EntryAction>> = {
  effect: { kind: 'effect', targets: ONE_ALLY, duration: { concentration: true, rounds: 10 }, changes: [] },
  heal: { kind: 'heal', targets: ONE_ALLY, amount: 'entered' },
  temporaryHitPoints: { kind: 'temporaryHitPoints', targets: { ...ONE_ALLY, self: true }, amount: 'entered' },
  removeConditions: { kind: 'removeConditions', targets: ONE_ALLY, conditions: ['poisoned'], pick: 'all' },
  summon: { kind: 'summon', creatures: [], count: 1, exclusive: false },
};

export const ANY_CREATURE = ANY_NUMBER_OF_ALLIES;

/** Zauber wirken, Fähigkeiten werden ausgelöst, Gegenstände benutzt */
export type MechanicsOwner = 'spell' | 'feature' | 'item';

/**
 * Fähigkeiten und Gegenstände wirken meist auf einen selbst und ohne Konzentration (Kampfrausch, Trank), Zauber eher
 * auf andere.
 */
export function newAction(kind: ActionKind, owner: MechanicsOwner): EntryAction {
  const action = NEW_ACTIONS[kind];
  return owner !== 'spell' && action.kind === 'effect'
    ? { ...action, targets: { ...ONE_ALLY, self: true }, duration: { concentration: false, rounds: 10 } }
    : action;
}

/** Beträge in Höhe der verbrauchten Ladungen gibt es nur an Gegenständen. */
export function isEntryAction(action: ItemAction): action is EntryAction {
  return !('amount' in action) || action.amount !== 'spentCharges';
}

export function mechanicsDraftOf(
  content: Extract<HomebrewContent, { readonly kind: 'spell' | 'feature' }>,
): MechanicsDraft {
  if (content.kind === 'spell') {
    return { ...EMPTY_MECHANICS_DRAFT, actions: content.spell.mechanics?.actions ?? [] };
  }
  const { feature } = content;
  const mechanics = feature.mechanics ?? NO_ENTRY_MECHANICS;
  return {
    actions: mechanics.actions,
    passives: passivesOf(feature.effects ?? []),
    uses: feature.uses ?? null,
    toggles: mechanics.toggles,
    grants: { ...EMPTY_GRANTS, ...mechanics.grants },
    cost: mechanics.cost ?? null,
  };
}

/** Zauber wirken nur beim Wirken. */
export function spellMechanicsOf(draft: MechanicsDraft): EntryMechanics {
  return { ...NO_ENTRY_MECHANICS, actions: draft.actions };
}

export function featureMechanicsOf(
  draft: MechanicsDraft,
): Required<Pick<FeatureData, 'effects' | 'uses' | 'mechanics'>> {
  return {
    effects: draft.passives.flatMap(({ when, per, changes }) =>
      changes.map((change): FeatureEffect => ({ target: 'sheet', change, when, per })),
    ),
    uses: draft.uses,
    mechanics: {
      actions: draft.actions,
      toggles: draft.toggles,
      grants: draft.grants,
      ...(draft.cost === null ? {} : { cost: draft.cost }),
    },
  };
}

/** Aufeinanderfolgende Wirkungen mit gleicher Bedingung bilden einen Baustein. */
function passivesOf(effects: readonly FeatureEffect[]): PassiveDraft[] {
  return effects.reduce<PassiveDraft[]>((groups, effect) => {
    if (effect.target !== 'sheet') {
      return groups;
    }
    const last = groups.at(-1);
    if (last !== undefined && last.when === effect.when && last.per === effect.per) {
      return [...groups.slice(0, -1), { ...last, changes: [...last.changes, effect.change] }];
    }
    return [...groups, { when: effect.when, per: effect.per, changes: [effect.change] }];
  }, []);
}

export function replacedAt<T>(list: readonly T[], index: number, item: T): T[] {
  return list.map((current, position) => (position === index ? item : current));
}

export function removedAt<T>(list: readonly T[], index: number): T[] {
  return list.filter((_, position) => position !== index);
}

export function hasGrants(grants: EntryGrants): boolean {
  return grants.spells.length + grants.savingThrows.length + (grants.skills ?? []).length > 0;
}
