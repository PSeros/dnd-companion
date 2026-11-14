import {
  type ActionTargets,
  type Ability,
  type ArmorCondition,
  type ContainerStats,
  type DamageType,
  type EffectChange,
  type ItemAction,
  type ItemCharges,
  type ItemGrants,
  type ItemMechanics,
  type ItemPassive,
  type ItemPower,
  type ItemPowerCost,
  type ItemVariant,
  NO_ITEM_GRANTS,
  NO_ITEM_MECHANICS,
  type NumericStat,
  type RechargeTrigger,
  type WeaponStats,
} from '@dnd/domain';

/** Was die Kuration an einem Gegenstand festlegt; alles andere liest der Parser aus dem Text. */
export interface CuratedItem {
  readonly mechanics?: ItemMechanics;
  /** Ersetzt die Ladungen aus dem Text; null, wenn sie nicht dem Gegenstand gehören (Figur: nur die Ziege) */
  readonly charges?: ItemCharges | null;
  readonly attunement?: boolean;
  /** Ersetzt den Bonus aus dem Text; null, wenn er nur unter einer Bedingung gilt */
  readonly bonus?: number | null;
  /** Ersetzt einzelne Werte der Grundwaffe (Sonnenklinge: gleißend und Finesse) */
  readonly weapon?: Partial<WeaponStats>;
  /** Magischer Behälter (Nimmervoller Beutel) */
  readonly container?: MagicContainer;
}

export interface MagicContainer {
  readonly weight: number | null;
  readonly container: ContainerStats;
}

/** Nach Kennung ohne Fassung */
export type CuratedItems = Readonly<Record<string, CuratedItem>>;

/** Eine Gruppe von Gegenständen: was in beiden Fassungen gleich wirkt, und was je Fassung eigen ist */
export interface ItemTable {
  readonly shared: CuratedItems;
  readonly srd51: CuratedItems;
  readonly srd521: CuratedItems;
}

/** Für die Prüfung, dass jeder Zauber eines Gegenstands im Kompendium steht */
export function itemSpellNames(curated: CuratedItems): readonly string[] {
  return powersOf(curated).flatMap(({ effect }) => (effect.kind === 'spell' ? [effect.spell] : []));
}

/** Für die Prüfung, dass jedes beschworene Wesen im Bestiarium steht */
export function itemCreatureNames(curated: CuratedItems): readonly string[] {
  return powersOf(curated).flatMap(({ effect }) =>
    effect.kind === 'actions'
      ? effect.actions.flatMap((action) => (action.kind === 'summon' ? action.creatures : []))
      : [],
  );
}

function powersOf(curated: CuratedItems): readonly ItemPower[] {
  return Object.values(curated).flatMap(({ mechanics }) => [
    ...(mechanics?.powers ?? []),
    ...(mechanics?.variants ?? []).flatMap(({ powers }) => powers),
  ]);
}

// Bausteine: Gegenstände

export function item(parts: Partial<ItemMechanics>): ItemMechanics {
  return { ...NO_ITEM_MECHANICS, ...parts };
}

/** Werte am Körper, ohne Bedingung */
export function passive(...changes: EffectChange[]): ItemMechanics {
  return item({ passive: changes.map((change) => ({ change })) });
}

/** Werte am Körper unter einer Rüstungsbedingung (Armschienen der Verteidigung: ohne Rüstung und Schild) */
export function passiveWhen(when: ArmorCondition, ...changes: EffectChange[]): ItemMechanics {
  return item({ passive: changes.map((change) => ({ change, when })) });
}

/** Passive Werte für `item({ passive })` und Sorten */
export function always(...changes: EffectChange[]): readonly ItemPassive[] {
  return changes.map((change) => ({ change }));
}

/** Ein Stück verbrauchen, eine Eigenschaft mit dieser Wirkung (Öl auftragen, Staub streuen) */
export function consumable(name: string, ...actions: ItemAction[]): ItemMechanics {
  return item({ powers: [power(name, CONSUME, ...actions)] });
}

/** Trinken verbraucht den Trank. */
export function potion(...actions: ItemAction[]): ItemMechanics {
  return consumable('Trinken', ...actions);
}

export function grants(parts: Partial<ItemGrants>): ItemGrants {
  return { ...NO_ITEM_GRANTS, ...parts };
}

/** Eine Sorte, beim Hinzufügen gewählt; ihre Werte kommen zu den festen dazu. */
export function variant(
  name: string,
  parts: { readonly passive?: readonly ItemPassive[]; readonly powers?: readonly ItemPower[] },
): ItemVariant {
  return { name, passive: parts.passive ?? [], powers: parts.powers ?? [] };
}

/** Handbücher und Leitfäden: +2 auf einen Attributswert bis zur Obergrenze, als eigene Anpassung */
export function manual(stat: NumericStat, maximum: number): ItemMechanics {
  return item({
    powers: [
      {
        name: 'Studieren',
        effect: { kind: 'adjustment', change: { kind: 'stat', stat, operation: 'add', value: 2, maximum } },
        cost: CONSUME,
      },
    ],
  });
}

// Bausteine: Kosten

export const FREE: ItemPowerCost = { kind: 'free' };
export const CONSUME: ItemPowerCost = { kind: 'consume' };
export const ALL_CHARGES: ItemPowerCost = { kind: 'allCharges' };

export function chargeCost(amount: number): ItemPowerCost {
  return { kind: 'charges', amount };
}

/** Die Runde wählt beim Benutzen, wie viele Ladungen sie ausgibt (Ring des Widders: 1–3). */
export function chosenChargeCost(min: number, max: number): ItemPowerCost {
  return { kind: 'chosenCharges', min, max };
}

// Bausteine: Eigenschaften

/** Eine Eigenschaft mit Wirkung in der App; ohne Aktionen zählt sie nur die Kosten. */
export function power(name: string, cost: ItemPowerCost, ...actions: ItemAction[]): ItemPower {
  return { name, effect: { kind: 'actions', actions }, cost };
}

/** Ein eigener Vorrat der Eigenschaft ohne Ladungen (einmal je Morgengrauen) */
export function withUses(itemPower: ItemPower, count = 1, recharge: RechargeTrigger = 'dawn'): ItemPower {
  return { ...itemPower, uses: { count, recharge } };
}

/** Einmal je Morgengrauen, ohne Ladungen; die Wirkung bleibt Text. */
export function daily(name: string): ItemPower {
  return withUses(power(name, FREE));
}

/** Ein Zauber aus Ladungen; `perLevelAbove` je Grad mehr bis `maxLevel` */
export function spellFor(
  spell: string,
  cost: { readonly charges: number; readonly perLevelAbove?: number; readonly maxLevel?: number },
): ItemPower {
  return {
    name: spell,
    effect: { kind: 'spell', spell },
    cost: {
      kind: 'charges',
      amount: cost.charges,
      ...(cost.perLevelAbove === undefined ? {} : { perLevelAbove: cost.perLevelAbove }),
      ...(cost.maxLevel === undefined ? {} : { maxLevel: cost.maxLevel }),
    },
  };
}

/** Ein Zauber aus einem eigenen Vorrat (einmal je Morgengrauen), ohne Ladungen */
export function spellDaily(spell: string, count = 1, recharge: RechargeTrigger = 'dawn'): ItemPower {
  return withUses(spellWith(spell, FREE), count, recharge);
}

/** Ein Zauber beliebig oft */
export function spellAtWill(spell: string): ItemPower {
  return spellWith(spell, FREE);
}

/** Ein Zauber mit beliebigen Kosten, etwa alle Ladungen oder ein Stück */
export function spellWith(spell: string, cost: ItemPowerCost): ItemPower {
  return { name: spell, effect: { kind: 'spell', spell }, cost };
}

/** Fester Grad, SG oder Angriffsbonus, wenn der Gegenstand sie nennt („SG 15“, „als Zauber des 5. Grades“) */
export function withCasting(
  itemPower: ItemPower,
  values: { readonly level?: number; readonly saveDc?: number; readonly attackBonus?: number },
): ItemPower {
  return itemPower.effect.kind === 'spell' ? { ...itemPower, effect: { ...itemPower.effect, ...values } } : itemPower;
}

// Bausteine: Ladungen (für `CuratedItem.charges`)

/** Feste Ladungen, ohne Aufladung, voll beim Hinzufügen */
export function fixedCharges(maximum: number): ItemCharges {
  return { maximum, recharge: null, start: 'full' };
}

/** Aufladen mit der Rast: alle, eine feste Zahl oder ein Wurf wie „1W6+4“, der eingetippt wird */
export function rechargingCharges(
  maximum: number,
  amount: 'all' | number | string,
  on: RechargeTrigger = 'dawn',
): ItemCharges {
  return {
    maximum,
    recharge: { on, amount: typeof amount === 'string' && amount !== 'all' ? { dice: amount } : amount },
    start: 'full',
  };
}

/** Der Bestand beim Hinzufügen wird gewürfelt und eingetippt („enthält 1W4+3 Perlen“). */
export function rolledStart(charges: ItemCharges, dice: string): ItemCharges {
  return { ...charges, start: { dice } };
}

// Bausteine: Aktionen und Änderungen

/** So viel Heilung wie eben verbrauchte Ladungen */
export function healSpentCharges(targets: ActionTargets): ItemAction {
  return { kind: 'heal', targets, amount: 'spentCharges' };
}

/** So viele temporäre TP wie eben verbrauchte Ladungen (Seelenamulett) */
export function temporaryHitPointsFromSpentCharges(targets: ActionTargets): ItemAction {
  return { kind: 'temporaryHitPoints', targets, amount: 'spentCharges' };
}

export function atLeast(stat: NumericStat, value: number): EffectChange {
  return { kind: 'stat', stat, operation: 'atLeast', value };
}

/** +`value`, höchstens bis `maximum`; ein höherer Wert bleibt (Ionenstein, Zwergischer Gürtel) */
export function addUpTo(stat: Ability, value: number, maximum: number): EffectChange {
  return { kind: 'stat', stat, operation: 'add', value, maximum };
}

/** Zusatzwürfel nur bei Treffern mit dieser Waffe selbst */
export function thisWeaponDice(dice: string, damageType: DamageType | null): EffectChange {
  return { kind: 'weaponDamageDice', dice, damageType, when: 'thisWeapon' };
}

/** Ring und Umhang des Schutzes: +1 auf RK und Rettungswürfe */
export const PROTECTION: ItemMechanics = passive(
  { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
  { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 },
);

export const RESISTANCE_TYPES: readonly (readonly [string, DamageType])[] = [
  ['Blitz', 'lightning'],
  ['Energie', 'force'],
  ['Feuer', 'fire'],
  ['Gift', 'poison'],
  ['Gleißend', 'radiant'],
  ['Kälte', 'cold'],
  ['Nekrotisch', 'necrotic'],
  ['Psychisch', 'psychic'],
  ['Säure', 'acid'],
  ['Schall', 'thunder'],
];

/** Ein magischer Behälter, dessen Inhalt nicht zählt: Gewicht laut Text, Fassungsvermögen in Kilogramm (null: offen) */
export function weightlessContainer(weight: number | null, capacity: number | null): MagicContainer {
  return { weight, container: { capacity, weightless: true } };
}
