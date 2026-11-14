import {
  type ArmorCondition,
  type EffectChange,
  type EntryToggle,
  type Item,
  type ItemCharges,
  type ItemGrants,
  type ItemPassive,
  type ItemPower,
  type ItemPowerCost,
  type ItemVariant,
  NO_ITEM_GRANTS,
} from '@dnd/domain';

/** Werte mit gemeinsamer Bedingung: Jeder Baustein „Passiv“ ist eine Gruppe. */
export interface ItemPassiveDraft {
  readonly when: ArmorCondition | null;
  readonly changes: readonly EffectChange[];
}

/** Was der Baukasten eines Gegenstands bearbeitet; Ladungen gehören dazu, weil Eigenschaften sie kosten. */
export interface ItemMechanicsDraft {
  readonly charges: ItemCharges | null;
  readonly passives: readonly ItemPassiveDraft[];
  readonly powers: readonly ItemPower[];
  readonly toggles: readonly EntryToggle[];
  readonly grants: ItemGrants;
  readonly variants: readonly ItemVariant[];
  /** Zauber und Grad wählt man beim Hinzufügen. */
  readonly spellScroll: boolean;
}

export const EMPTY_ITEM_MECHANICS_DRAFT: ItemMechanicsDraft = {
  charges: null,
  passives: [],
  powers: [],
  toggles: [],
  grants: NO_ITEM_GRANTS,
  variants: [],
  spellScroll: false,
};

/** So beginnen neue Ladungen: voll, ohne Aufladen */
export const NEW_CHARGES: ItemCharges = { maximum: 3, recharge: null, start: 'full' };

const FREE: ItemPowerCost = { kind: 'free' };

export function itemMechanicsDraftOf(item: Pick<Item, 'charges' | 'mechanics'>): ItemMechanicsDraft {
  const { mechanics } = item;
  return {
    charges: item.charges,
    passives: passiveGroupsOf(mechanics.passive),
    powers: mechanics.powers,
    toggles: mechanics.toggles,
    grants: mechanics.grants,
    variants: mechanics.variants,
    spellScroll: mechanics.spellScroll === true,
  };
}

export function itemMechanicsOf(draft: ItemMechanicsDraft): Pick<Item, 'charges' | 'mechanics'> {
  return {
    charges: draft.charges,
    mechanics: {
      passive: passivesOf(draft.passives),
      powers: draft.powers,
      toggles: draft.toggles,
      grants: draft.grants,
      variants: draft.variants,
      ...(draft.spellScroll ? { spellScroll: true } : {}),
    },
  };
}

/** Ohne Ladungen kostet nichts mehr Ladungen. */
export function withoutCharges(draft: ItemMechanicsDraft): ItemMechanicsDraft {
  const freed = (powers: readonly ItemPower[]) =>
    powers.map((power) => (costsCharges(power.cost) ? { ...power, cost: FREE } : power));
  return {
    ...draft,
    charges: null,
    powers: freed(draft.powers),
    variants: draft.variants.map((variant) => ({ ...variant, powers: freed(variant.powers) })),
  };
}

/** Eigene Gegenstände der Spieler sind genau ein Exemplar: Sorte und Zauber der Rolle lassen sich nicht mehr wählen. */
export function withoutCopyChoices(draft: ItemMechanicsDraft): ItemMechanicsDraft {
  return { ...draft, variants: [], spellScroll: false };
}

export function costsCharges(cost: ItemPowerCost): boolean {
  return cost.kind !== 'free' && cost.kind !== 'consume';
}

/** Eine neue Eigenschaft zählt nur, bis sie etwas bekommt; ihr Name ist im Gegenstand eindeutig. */
export function newPower(powers: readonly ItemPower[], nameFor: (number: number) => string): ItemPower {
  const taken = new Set(powers.map(({ name }) => name));
  const number = Array.from({ length: powers.length + 1 }, (_, index) => index + 1).find(
    (candidate) => !taken.has(nameFor(candidate)),
  );
  return { name: nameFor(number ?? powers.length + 1), effect: { kind: 'actions', actions: [] }, cost: FREE };
}

function passivesOf(groups: readonly ItemPassiveDraft[]): ItemPassive[] {
  return groups.flatMap(({ when, changes }) =>
    changes.map((change): ItemPassive => (when === null ? { change } : { change, when })),
  );
}

/** Aufeinanderfolgende Werte mit gleicher Bedingung bilden einen Baustein. */
function passiveGroupsOf(passive: readonly ItemPassive[]): ItemPassiveDraft[] {
  return passive.reduce<ItemPassiveDraft[]>((groups, { change, when }) => {
    const condition = when ?? null;
    const last = groups.at(-1);
    if (last !== undefined && last.when === condition) {
      return [...groups.slice(0, -1), { ...last, changes: [...last.changes, change] }];
    }
    return [...groups, { when: condition, changes: [change] }];
  }, []);
}
