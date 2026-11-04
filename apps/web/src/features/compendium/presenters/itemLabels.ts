import type { ArmorStats, Coin, DamagePart, ItemCost, WeaponDamage, WeaponStats } from '@dnd/domain';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Kürzel der Münzen wie im Regelwerk */
export const COIN_LABELS: Readonly<Record<Coin, string>> = { cp: 'KM', sp: 'SM', ep: 'EM', gp: 'GM', pp: 'PM' };

const AMOUNT = new Intl.NumberFormat('de');
const KILOGRAMS = new Intl.NumberFormat('de', { maximumFractionDigits: 2 });

/** „1.500 GM“ */
export function costText(cost: ItemCost): string {
  return `${AMOUNT.format(cost.amount)} ${COIN_LABELS[cost.coin]}`;
}

/** „0,25 kg“, „27,5 kg“ */
export function weightText(kilograms: number): string {
  return `${KILOGRAMS.format(kilograms)} kg`;
}

/** „1W8+3 Hieb“, „1W4−1 Stich“, „1 Stich“ */
export function damageText(damage: WeaponDamage, t: Translate): string {
  return `${damage.dice}${modifierText(damage.modifier)} ${t(`items.damageTypes.${damage.type}`)}`;
}

/** „1W6+3 Stich + 1W4 Gift“: Zusatzschaden ohne Modifikator hinter dem Grundschaden */
export function damageWithExtrasText(
  damage: WeaponDamage | null,
  extraDamage: readonly DamagePart[],
  t: Translate,
): string {
  const parts = [
    ...(damage === null ? [] : [damageText(damage, t)]),
    ...extraDamage.map((part) => damageText({ ...part, modifier: 0 }, t)),
  ];
  return parts.join(' + ');
}

/** Schaden laut Tabelle ohne Attribut: „1W8 Hieb · Vielseitig (1W10)“ */
export function weaponSummary(weapon: WeaponStats, t: Translate): string {
  const base = weapon.damage === null ? null : { ...weapon.damage, modifier: 0 };
  const damage =
    base === null && weapon.extraDamage.length === 0 ? [] : [damageWithExtrasText(base, weapon.extraDamage, t)];
  const properties = weapon.propertiesText === '−' || weapon.propertiesText === '' ? [] : [weapon.propertiesText];
  return [...damage, ...properties].join(' · ');
}

/** „RK 13 + GES (max. 2)“, „RK 16 · Stärke 13“, „+2 RK“ */
export function armorSummary(armor: ArmorStats, bonus: number | null, t: Translate): string {
  const armorClass = armor.armorClass + (bonus ?? 0);
  if (armor.type === 'shield') {
    return t('items.shieldBonus', { value: armorClass });
  }
  const base = t(`items.armorClassBy.${armor.type}`, { value: armorClass });
  return armor.strength === null ? base : `${base} · ${t('items.strengthRequired', { value: armor.strength })}`;
}

function modifierText(modifier: number): string {
  if (modifier === 0) {
    return '';
  }
  return modifier > 0 ? `+${modifier}` : `−${Math.abs(modifier)}`;
}
