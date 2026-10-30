import type { Item } from '@dnd/domain';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** „Waffe (beliebiges Schwert) · selten · erfordert Einstimmung“ */
export function itemTypeText(
  item: Pick<Item, 'category' | 'variant' | 'rarity' | 'attunement' | 'attunementRequirement'>,
  t: Translate,
): string {
  const category = t(`items.categories.${item.category}`);
  const kind = item.variant === null ? category : `${category} (${item.variant})`;
  const rarity = item.rarity === null ? [] : [t(`items.rarities.${item.rarity}`)];
  const attunement = item.attunement
    ? [[t('items.requiresAttunement'), item.attunementRequirement].filter(Boolean).join(' ')]
    : [];
  return [kind, ...rarity, ...attunement].join(' · ');
}
