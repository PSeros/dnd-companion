import type { Coin, DamagePart, DamageType, ItemCost, WeaponProperty, WeaponStats } from '@dnd/domain';

/** Werte aus den Ausrüstungstabellen, so wie sie im Regelwerk stehen („5 GM“, „0,5 kg“, „1W6 Hieb“ …) */

const COIN_CODES: Readonly<Record<string, Coin>> = { KM: 'cp', SM: 'sp', EM: 'ep', GM: 'gp', PM: 'pp' };

/** Schadensarten, wie sie im Regelwerk stehen – kleingeschrieben, damit „Gift“ und „gift“ gleich gelten */
const DAMAGE_TYPES: Readonly<Record<string, DamageType>> = {
  hieb: 'slashing',
  stich: 'piercing',
  wucht: 'bludgeoning',
  säure: 'acid',
  kälte: 'cold',
  feuer: 'fire',
  energie: 'force',
  blitz: 'lightning',
  nekrotisch: 'necrotic',
  gift: 'poison',
  psychisch: 'psychic',
  gleißend: 'radiant',
  schall: 'thunder',
};

const PROPERTY_WORDS: Readonly<Record<string, WeaponProperty>> = {
  geschosse: 'ammunition',
  finesse: 'finesse',
  schwer: 'heavy',
  leicht: 'light',
  laden: 'loading',
  weitreichend: 'reach',
  besonders: 'special',
  wurfwaffe: 'thrown',
  zweihändig: 'twoHanded',
  vielseitig: 'versatile',
  pakt: 'pactOfTheBlade',
};

/** „1.500“ → 1500, „0,5“ → 0,5 */
export function germanNumber(text: string): number {
  return Number(text.trim().replaceAll('.', '').replace(',', '.'));
}

/** „5 GM“, „1.500 GM“; „−“ oder „Variiert“ ergeben null. */
export function parseCost(text: string): ItemCost | null {
  const match = /^([\d.]+)\s*(KM|SM|EM|GM|PM)$/.exec(text.trim());
  const coin = match?.[2] === undefined ? undefined : COIN_CODES[match[2]];
  return match?.[1] === undefined || coin === undefined ? null : { amount: germanNumber(match[1]), coin };
}

/** Kilogramm: „0,5 kg“, „125 g“, „2,5 kg (voll)“; „−“ ergibt null. */
export function parseWeight(text: string): number | null {
  const match = /^([\d.,]+)\s*(kg|g)\b/.exec(text.trim());
  if (match?.[1] === undefined) {
    return null;
  }
  const value = germanNumber(match[1]);
  return match[2] === 'g' ? value / 1000 : value;
}

/** „1W6 Hieb“, „1 Stich“ (Blasrohr), „2W6 Feuerschaden“; „−“ und Unbekanntes ergeben null. */
export function parseDamage(text: string): DamagePart | null {
  const match = /^(\d+(?:W\d+)?)\s+(\p{L}+?)(?:schaden)?$/iu.exec(text.trim());
  const type = match?.[2] === undefined ? undefined : DAMAGE_TYPES[match[2].toLowerCase()];
  return match?.[1] === undefined || type === undefined ? null : { dice: match[1].toUpperCase(), type };
}

/**
 * „1W8 Hieb + 1W4 Gift“: der erste Teil ist der Grundschaden (mit Attributsmodifikator), die übrigen Zusatzschaden.
 * „−“ ergibt keinen Schaden (Netz); null, wenn ein Teil unlesbar ist.
 */
export function parseDamageParts(text: string): Pick<WeaponStats, 'damage' | 'extraDamage'> | null {
  if (text.trim() === '−' || text.trim() === '-') {
    return { damage: null, extraDamage: [] };
  }
  const parts = text.split('+').map(parseDamage);
  const [damage, ...extraDamage] = parts;
  if (damage == null || !extraDamage.every((part): part is DamagePart => part !== null)) {
    return null;
  }
  return { damage, extraDamage };
}

export interface ParsedWeaponProperties {
  readonly properties: readonly WeaponProperty[];
  readonly versatileDice: string | null;
  readonly range: WeaponStats['range'];
}

/** „Vielseitig (1W8), Wurfwaffe (Reichweite 6/18)“; 2024 nennt bei Geschossen auch die Munition („…, Pfeil“). */
export function parseWeaponProperties(text: string): ParsedWeaponProperties {
  const words = text
    .split(/,(?![^(]*\))/)
    .map((part) => part.trim().split(/[\s(]/)[0]?.toLowerCase() ?? '')
    .flatMap((word) => {
      const property = PROPERTY_WORDS[word];
      return property === undefined ? [] : [property];
    });
  const versatile = /Vielseitig \((\d+W\d+)\)/i.exec(text);
  const range = /Reichweite ([\d,]+)\/([\d,]+)/.exec(text);
  return {
    properties: words,
    versatileDice: versatile?.[1] ?? null,
    range:
      range?.[1] === undefined || range[2] === undefined
        ? null
        : { normal: germanNumber(range[1]), long: germanNumber(range[2]) },
  };
}

/** „11 + GES-Modifikator“, „16“, „+2“ (Schild) – die Zahl am Anfang */
export function parseArmorClass(text: string): number {
  const match = /^\+?(\d+)/.exec(text.trim());
  if (match?.[1] === undefined) {
    throw new Error(`Unbekannte Rüstungsklasse: ${text}`);
  }
  return Number(match[1]);
}

/** „STR 13“ (2014), „Stä. 13“ (2024); „−“ ergibt null. */
export function parseStrength(text: string): number | null {
  const match = /(\d+)/.exec(text);
  return match?.[1] === undefined ? null : Number(match[1]);
}
