import {
  type ArmorCondition,
  type ContainerStats,
  type DamageType,
  type EffectChange,
  type ItemAction,
  type ItemCharges,
  type ItemMechanics,
  type ItemPower,
  type ItemPowerCost,
  type ItemVariant,
  NO_ITEM_GRANTS,
  NO_ITEM_MECHANICS,
  type NumericStat,
  passiveMechanics,
} from '@dnd/domain';
import { add, effect, heal, lasting, ONE_ALLY, resistance } from '../spells/spellMechanics';

/** Was die Kuration an einem magischen Gegenstand festlegt; alles andere liest der Parser aus dem Text. */
export interface CuratedItem {
  readonly mechanics?: ItemMechanics;
  /** Ersetzt die Ladungen aus dem Text; null, wenn sie nicht dem Gegenstand gehören (Figur: nur die Ziege) */
  readonly charges?: ItemCharges | null;
  readonly attunement?: boolean;
  /** Ersetzt den Bonus aus dem Text; null, wenn er nur unter einer Bedingung gilt */
  readonly bonus?: number | null;
}

/** Nach Kennung ohne Fassung; die Tabellen liegen je Fassung in `srd51/` und `srd521/`. */
export type CuratedItems = Readonly<Record<string, CuratedItem>>;

/** Für die Prüfung, dass jeder Zauber eines Gegenstands im Kompendium steht */
export function itemSpellNames(curated: CuratedItems): readonly string[] {
  return Object.values(curated).flatMap(({ mechanics }) =>
    [...(mechanics?.powers ?? []), ...(mechanics?.variants ?? []).flatMap(({ powers }) => powers)].flatMap(
      ({ effect: powerEffect }) => (powerEffect.kind === 'spell' ? [powerEffect.spell] : []),
    ),
  );
}

// Bausteine

export function item(parts: Partial<ItemMechanics>): ItemMechanics {
  return { ...NO_ITEM_MECHANICS, ...parts };
}

function power(name: string, cost: ItemPowerCost, ...actions: ItemAction[]): ItemPower {
  return { name, effect: { kind: 'actions', actions }, cost };
}

/** Ein Zauber aus Ladungen; `perLevelAbove` je Grad mehr bis `maxLevel` */
export function spellFor(
  spell: string,
  cost: { readonly charges: number; readonly perLevelAbove?: number; readonly maxLevel?: number },
): ItemPower {
  return {
    name: spell,
    effect: { kind: 'spell', spell },
    cost: { kind: 'charges', amount: cost.charges, ...rest(cost) },
  };
}

function rest(cost: { readonly perLevelAbove?: number; readonly maxLevel?: number }) {
  return {
    ...(cost.perLevelAbove === undefined ? {} : { perLevelAbove: cost.perLevelAbove }),
    ...(cost.maxLevel === undefined ? {} : { maxLevel: cost.maxLevel }),
  };
}

/** Benutzen ohne Wirkung in der App: Es zählt nur die Kosten, die Wirkung bleibt Text (meist gegen Gegner). */
function textPower(name: string, cost: ItemPowerCost): ItemPower {
  return power(name, cost);
}

/** Einmal je Morgengrauen, ohne Ladungen */
export function daily(name: string): ItemPower {
  return { ...textPower(name, { kind: 'free' }), uses: { count: 1, recharge: 'dawn' } };
}

function chosenCharges(name: string, max: number): ItemPower {
  return textPower(name, { kind: 'chosenCharges', min: 1, max });
}

const CONSUME: ItemPowerCost = { kind: 'consume' };

/** Trinken verbraucht den Trank. */
function potion(...actions: ItemAction[]): ItemMechanics {
  return item({ powers: [power('Trinken', CONSUME, ...actions)] });
}

function passiveWhen(when: ArmorCondition, ...changes: EffectChange[]): ItemMechanics {
  return item({ passive: changes.map((change) => ({ change, when })) });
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

/** Je Sorte eine Resistenz für eine Stunde, beim Hinzufügen gewählt */
export function resistancePotion(): ItemMechanics {
  return item({ variants: RESISTANCE_TYPES.map(([name, damageType]) => resistanceVariant(name, damageType)) });
}

function resistanceVariant(name: string, damageType: DamageType): ItemVariant {
  return {
    name,
    passive: [],
    powers: [power('Trinken', CONSUME, effect(ONE_ALLY, lasting(null), [resistance(damageType)]))],
  };
}

const RESISTANCE_TYPES: readonly (readonly [string, DamageType])[] = [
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

const PROTECTION: readonly EffectChange[] = [
  add('armorClass', 1),
  { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 },
];

const atLeast = (stat: NumericStat, value: number): EffectChange => ({
  kind: 'stat',
  stat,
  operation: 'atLeast',
  value,
});

// Gegenstände, deren Text in beiden Regelversionen gleich wirkt

const HEALING_STAFF = item({
  powers: [
    spellFor('Wunden heilen', { charges: 1, perLevelAbove: 1, maxLevel: 4 }),
    spellFor('Schwache Genesung', { charges: 2 }),
    spellFor('Massen-Wunden heilen', { charges: 5 }),
  ],
});

const FLAME_TONGUE = item({
  toggles: [{ changes: [{ kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' }] }],
});

const ARCHERY_BRACERS = item({
  passive: [{ change: { kind: 'weaponBonus', attack: 0, damage: 2, when: 'bow' } }],
  grants: { ...NO_ITEM_GRANTS, weapons: ['Langbogen, Kurzbogen'] },
});

const RAM_RING = item({ powers: [chosenCharges('Widderkopf', 3), chosenCharges('Gegenstand zerstören', 3)] });

export const SHARED_ITEMS: CuratedItems = {
  'ring-des-schutzes': { mechanics: passiveMechanics(PROTECTION) },
  'umhang-des-schutzes': { mechanics: passiveMechanics(PROTECTION) },
  'amulett-der-gesundheit': { mechanics: passiveMechanics([atLeast('constitution', 19)]) },
  'stirnband-der-intelligenz': { mechanics: passiveMechanics([atLeast('intelligence', 19)]) },
  'panzerhandschuhe-der-ogerkraft': { mechanics: passiveMechanics([atLeast('strength', 19)]) },
  'stab-der-heilung': { mechanics: HEALING_STAFF },
  heiltrank: { mechanics: potion(heal(ONE_ALLY, 'entered')) },
  flammenzunge: { mechanics: FLAME_TONGUE },
  'armschienen-der-verteidigung': { mechanics: passiveWhen('noArmorNoShield', add('armorClass', 2)) },
  'armschienen-des-bogenschuetzen': { mechanics: ARCHERY_BRACERS },
  zauberschriftrolle: { mechanics: item({ spellScroll: true }) },
  'ring-des-widders': { mechanics: RAM_RING },
  mithralruestung: { mechanics: item({ unhinderedArmor: true }) },
  'figur-der-wundersamen-kraft': { charges: null },
};

/** Magische Behälter: Gewicht laut Text und ob ihr Inhalt zählt */
export const CURATED_MAGIC_CONTAINERS: Readonly<
  Record<string, { readonly weight: number | null; readonly container: ContainerStats }>
> = {
  'nimmervoller-beutel': { weight: 7.5, container: { capacity: 250, weightless: true } },
  'praktischer-rucksack': { weight: 2.5, container: { capacity: 60, weightless: true } },
  'tragbares-loch': { weight: null, container: { capacity: null, weightless: true } },
};
