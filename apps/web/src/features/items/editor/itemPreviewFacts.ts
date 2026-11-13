import type { Item, WeaponStats } from '@dnd/domain';
import { armorSummary, costText, weaponSummary, weightText } from '../../compendium/presenters/itemLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Die Werte der Vorschau: Schaden, Bonus, RK, Preis, Gewicht, Ladungen – nur was angegeben ist */
export function itemPreviewFacts(item: Item, t: Translate): [string, string][] {
  const fact = (label: string, value: string | null): [string, string][] => (value === null ? [] : [[t(label), value]]);
  return [
    ...(item.weapon === null ? [] : weaponFacts(item.weapon, item.bonus, t)),
    ...fact('items.armorClass', item.armor === null ? null : armorSummary(item.armor, item.bonus, t)),
    ...fact('items.cost', item.cost === null ? null : costText(item.cost)),
    ...fact('items.weight', item.weight === null ? null : weightText(item.weight)),
    ...fact('items.charges', item.charges === null ? null : String(item.charges.maximum)),
  ];
}

function weaponFacts(weapon: WeaponStats, bonus: number | null, t: Translate): [string, string][] {
  const damage: [string, string] = [t('items.damage'), weaponSummary(weapon, t)];
  return bonus === null ? [damage] : [damage, [t('itemEditor.bonus'), `+${bonus}`]];
}
