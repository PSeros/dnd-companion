import { ARMOR } from './curated/armor';
import { GEAR } from './curated/gear';
import { POTIONS } from './curated/potions';
import { RINGS } from './curated/rings';
import { RODS_AND_SCROLLS } from './curated/rodsAndScrolls';
import { STAFFS } from './curated/staffs';
import { WANDS } from './curated/wands';
import { WEAPONS } from './curated/weapons';
import { WONDROUS_1 } from './curated/wondrous1';
import { WONDROUS_2 } from './curated/wondrous2';
import { WONDROUS_3 } from './curated/wondrous3';
import { WONDROUS_4 } from './curated/wondrous4';
import { WONDROUS_5 } from './curated/wondrous5';
import { WONDROUS_6 } from './curated/wondrous6';
import { WONDROUS_7 } from './curated/wondrous7';
import { WONDROUS_8 } from './curated/wondrous8';
import type { CuratedItems, ItemTable } from './itemMechanics';

export const ITEM_TABLES: readonly ItemTable[] = [
  POTIONS,
  RINGS,
  WANDS,
  STAFFS,
  RODS_AND_SCROLLS,
  ARMOR,
  WEAPONS,
  WONDROUS_1,
  WONDROUS_2,
  WONDROUS_3,
  WONDROUS_4,
  WONDROUS_5,
  WONDROUS_6,
  WONDROUS_7,
  WONDROUS_8,
  GEAR,
];

/** Alle kuratierten Gegenstände einer Fassung: die gemeinsamen und die eigenen */
export function curatedItemsFor(source: 'srd51' | 'srd521', tables: readonly ItemTable[] = ITEM_TABLES): CuratedItems {
  return tables.reduce<CuratedItems>((all, table) => ({ ...all, ...table.shared, ...table[source] }), {});
}

/** Kennungen, die eine Fassung mehr als einmal kuratiert; dann gewönne stillschweigend die letzte. */
export function duplicateItemSlugs(source: 'srd51' | 'srd521', tables: readonly ItemTable[] = ITEM_TABLES): string[] {
  const slugs = tables.flatMap((table) => [...Object.keys(table.shared), ...Object.keys(table[source])]);
  return [...new Set(slugs.filter((slug, index) => slugs.indexOf(slug) !== index))];
}
