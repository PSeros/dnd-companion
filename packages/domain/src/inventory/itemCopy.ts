import type { SpellReference } from '../character/characterSpells';
import type { Item } from '../compendium/item';
import type { ItemPower, ItemVariant } from '../compendium/itemMechanics';

export interface ScrollSpell {
  readonly spell: SpellReference;
  /** Der Grad, auf dem die Rolle geschrieben ist; mindestens der des Zaubers */
  readonly level: number;
}

/** Was ein Exemplar vom Gegenstand unterscheidet */
export interface ItemCopy {
  readonly variant: string | null;
  readonly scroll: ScrollSpell | null;
}

interface ScrollValues {
  readonly saveDc: number;
  readonly attackBonus: number;
}

/** SG und Angriffsbonus einer Zauberschriftrolle bis zu diesem Grad; in beiden Regelversionen gleich */
const SCROLL_TABLE: readonly (ScrollValues & { readonly upToLevel: number })[] = [
  { upToLevel: 2, saveDc: 13, attackBonus: 5 },
  { upToLevel: 4, saveDc: 15, attackBonus: 7 },
  { upToLevel: 6, saveDc: 17, attackBonus: 9 },
  { upToLevel: 8, saveDc: 18, attackBonus: 10 },
];
const HIGHEST_SCROLL: ScrollValues = { saveDc: 19, attackBonus: 11 };

export function scrollValues(level: number): ScrollValues {
  const row = SCROLL_TABLE.find(({ upToLevel }) => level <= upToLevel);
  return row === undefined ? HIGHEST_SCROLL : { saveDc: row.saveDc, attackBonus: row.attackBonus };
}

/** Der Gegenstand, wie dieses Exemplar ihn hat: mit gewählter Sorte bzw. dem Zauber der Schriftrolle */
export function itemOfCopy(item: Item, copy: ItemCopy): Item {
  const variant = item.mechanics.variants.find(({ name }) => name === copy.variant);
  const withVariant = variant === undefined ? item : withVariantOf(item, variant);
  return copy.scroll === null ? withVariant : withScroll(withVariant, copy.scroll);
}

function withVariantOf(item: Item, variant: ItemVariant): Item {
  const { mechanics } = item;
  return {
    ...item,
    name: `${item.name} (${variant.name})`,
    mechanics: {
      ...mechanics,
      passive: [...mechanics.passive, ...variant.passive],
      powers: [...mechanics.powers, ...variant.powers],
    },
  };
}

/** Wirken verbraucht die Rolle. */
function withScroll(item: Item, { spell, level }: ScrollSpell): Item {
  const power: ItemPower = {
    name: spell.name,
    effect: { kind: 'spell', spell: spell.name, level, ...scrollValues(level) },
    cost: { kind: 'consume' },
  };
  return {
    ...item,
    name: `${item.name} (${spell.name})`,
    mechanics: { ...item.mechanics, powers: [...item.mechanics.powers, power] },
  };
}
