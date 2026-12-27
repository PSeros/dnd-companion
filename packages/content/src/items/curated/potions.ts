import type { DamageType, EffectChange, ItemAction, ItemMechanics, ItemVariant } from '@dnd/domain';
import {
  add,
  advantage,
  cure,
  disadvantage,
  effect,
  heal,
  lasting,
  concentration,
  marker,
  ONE_ALLY,
  ONE_MINUTE,
  PHYSICAL_RESISTANCES,
  resistance,
  rolledHeal,
  speed,
  TEN_MINUTES,
  UNTIL_LONG_REST,
  withCondition,
} from '../../spells/spellMechanics';
import {
  atLeast,
  CONSUME,
  consumable,
  item,
  type ItemTable,
  potion,
  power,
  RESISTANCE_TYPES,
  spellWith,
  variant,
  withCasting,
} from '../itemMechanics';

/** Je Sorte eine Resistenz für eine Stunde, beim Hinzufügen gewählt */
function resistancePotion(): ItemMechanics {
  return item({ variants: RESISTANCE_TYPES.map(([name, damageType]) => resistanceVariant(name, damageType)) });
}

function resistanceVariant(name: string, damageType: DamageType): ItemVariant {
  return variant(name, {
    powers: [power('Trinken', CONSUME, effect(ONE_ALLY, lasting(null), [resistance(damageType)]))],
  });
}

/** Je Riesenart eine Sorte; der Trank wirkt nicht, wenn die Stärke schon so hoch ist (atLeast). */
function giantStrengthPotion(giants: readonly (readonly [string, number])[]): ItemMechanics {
  return item({
    variants: giants.map(([name, strength]) =>
      variant(name, {
        powers: [power('Trinken', CONSUME, effect(ONE_ALLY, lasting(null), [atLeast('strength', strength)]))],
      }),
    ),
  });
}

const SWIFTNESS: readonly EffectChange[] = [
  { kind: 'stat', stat: 'speed', operation: 'multiply', value: 2 },
  add('armorClass', 2),
  advantage({ test: 'savingThrow', ability: 'dexterity' }),
];

const GASEOUS_SAVES: readonly EffectChange[] = [
  advantage({ test: 'savingThrow', ability: 'strength' }),
  advantage({ test: 'savingThrow', ability: 'dexterity' }),
  advantage({ test: 'savingThrow', ability: 'constitution' }),
];

const GROWTH: readonly EffectChange[] = [
  advantage({ test: 'abilityCheck', ability: 'strength' }),
  advantage({ test: 'savingThrow', ability: 'strength' }),
  { kind: 'weaponDamageDice', dice: '1W4', damageType: null },
];

const SHRINKING: readonly EffectChange[] = [
  disadvantage({ test: 'abilityCheck', ability: 'strength' }),
  disadvantage({ test: 'savingThrow', ability: 'strength' }),
];

const BLESSING: readonly EffectChange[] = [
  { kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' },
  { kind: 'd20Dice', scope: { test: 'savingThrow' }, dice: '1W4' },
];

/** Der Bonus gehört der Waffe; welche das ist, weiß nur der Tisch, darum gilt er für Nah- und Fernkampf. */
const SHARPNESS: readonly EffectChange[] = [
  { kind: 'weaponBonus', attack: 3, damage: 3, when: 'meleeWeapon' },
  { kind: 'weaponBonus', attack: 3, damage: 3, when: 'rangedWeapon' },
];

const TEMPORARY_HIT_POINTS_10: ItemAction = {
  kind: 'temporaryHitPoints',
  targets: ONE_ALLY,
  amount: { perLevel: 0, ability: null, base: 10 },
};

/** Das Aufstreichen auf Wesen; das Ausgießen auf den Boden wirkt gegen Gelände und bleibt Text. */
function slipperyOil(onCreature: ItemAction): ItemMechanics {
  return item({ powers: [power('Auftragen', CONSUME, onCreature), power('Ausgießen', CONSUME)] });
}

const GIANTS_2014: readonly (readonly [string, number])[] = [
  ['Hügelriese', 21],
  ['Frost-/Steinriese', 23],
  ['Feuerriese', 25],
  ['Wolkenriese', 27],
  ['Sturmriese', 29],
];

const GIANTS_2024: readonly (readonly [string, number])[] = [
  ['Hügel', 21],
  ['Frost oder Stein', 23],
  ['Feuer', 25],
  ['Wolken', 27],
  ['Sturm', 29],
];

/** Tränke und Öle */
export const POTIONS: ItemTable = {
  shared: {
    liebestrank: { mechanics: potion(withCondition(marker(ONE_ALLY, lasting(null)), 'charmed')) },
    'oel-der-koerperlosigkeit': { mechanics: consumable('Auftragen', marker(ONE_ALLY, lasting(null))) },
    'trank-der-geschwindigkeit': { mechanics: potion(effect(ONE_ALLY, lasting(ONE_MINUTE), SWIFTNESS)) },
    'trank-der-unsichtbarkeit': {
      mechanics: potion(withCondition(marker(ONE_ALLY, lasting(null)), 'invisible')),
    },
    'trank-der-verkleinerung': { mechanics: potion(effect(ONE_ALLY, lasting(null), SHRINKING)) },
    'trank-des-fliegens': { mechanics: potion(effect(ONE_ALLY, lasting(null), [speed('fly', 'walking')])) },
    // Schaden und Rettungswurf trifft den Trinkenden selbst und bleibt Text; der Verbrauch wird gezählt.
    'trank-des-gifts': { mechanics: potion() },
    'trank-des-heldenmuts': {
      mechanics: potion(TEMPORARY_HIT_POINTS_10, effect(ONE_ALLY, lasting(null), BLESSING)),
    },
    'trank-des-kletterns': {
      mechanics: potion(
        effect(ONE_ALLY, lasting(null), [
          speed('climb', 'walking'),
          advantage({ test: 'abilityCheck', skill: 'athletics', against: 'climbing' }),
        ]),
      ),
    },
  },
  srd51: {
    // Wie viel er heilt, hängt an der Seltenheit; die Tabelle steht im Text.
    heiltrank: { mechanics: potion(heal(ONE_ALLY, 'entered')) },
    'oel-der-glaette': { mechanics: slipperyOil(marker(ONE_ALLY, UNTIL_LONG_REST)) },
    'oel-der-schaerfe': { mechanics: consumable('Auftragen', effect(ONE_ALLY, lasting(null), SHARPNESS)) },
    // 2014 gilt die Resistenz nur gegen nichtmagischen Schaden; das kann die App nicht trennen
    'trank-der-gasfoermigen-gestalt': {
      mechanics: potion(effect(ONE_ALLY, lasting(null), [speed('fly', 3), ...GASEOUS_SAVES])),
    },
    'trank-der-riesenstaerke': { mechanics: giantStrengthPotion(GIANTS_2014) },
    // Der Zauber darf eine Stunde lang beliebig oft gewirkt werden; das Zeichen erinnert daran.
    'trank-der-tierfreundschaft': { mechanics: potion(marker(ONE_ALLY, lasting(null))) },
    'trank-der-wasseratmung': { mechanics: potion(marker(ONE_ALLY, lasting(null))) },
    'trank-des-gedankenlesens': { mechanics: potion(marker(ONE_ALLY, concentration(ONE_MINUTE))) },
    'trank-des-hellsehens': { mechanics: potion(marker(ONE_ALLY, concentration(TEN_MINUTES))) },
    'trank-des-wachstums': { mechanics: potion(effect(ONE_ALLY, lasting(null), GROWTH)) },
    'trank-des-widerstands': { mechanics: resistancePotion() },
  },
  srd521: {
    'elixier-der-gesundheit': {
      mechanics: potion(cure(ONE_ALLY, ['blinded', 'paralyzed', 'deafened', 'poisoned'], 'all')),
    },
    heiltrank: { mechanics: potion(rolledHeal(ONE_ALLY, { dice: '2W4', bonus: 2 })) },
    heiltraenke: { mechanics: potion(heal(ONE_ALLY, 'entered')) },
    'oel-der-glaette': {
      mechanics: slipperyOil(effect(ONE_ALLY, UNTIL_LONG_REST, [speed('swim', 'walking')])),
    },
    // Die Waffe wird dauerhaft zur Waffe +3; ein Zeichen am Träger würde für alle Waffen gelten
    'oel-der-schaerfe': { mechanics: consumable('Auftragen') },
    'trank-der-gasfoermigen-gestalt': {
      mechanics: potion(effect(ONE_ALLY, lasting(null), [speed('fly', 3), ...GASEOUS_SAVES, ...PHYSICAL_RESISTANCES])),
    },
    'trank-der-langlebigkeit': { mechanics: potion() },
    'trank-der-resistenz': { mechanics: resistancePotion() },
    'trank-der-riesenstaerke': { mechanics: giantStrengthPotion(GIANTS_2024) },
    'trank-der-tierfreundschaft': {
      mechanics: item({ powers: [withCasting(spellWith('Tierfreundschaft', CONSUME), { level: 3, saveDc: 13 })] }),
    },
    'trank-der-unverwundbarkeit': {
      mechanics: potion(effect(ONE_ALLY, lasting(ONE_MINUTE), [resistance('all')])),
    },
    // Erschöpfung kennt die App nicht als beendbaren Zustand; die Stufen entfernt der Tisch von Hand
    'trank-der-vitalitaet': {
      mechanics: potion(cure(ONE_ALLY, ['poisoned'], 'all'), marker(ONE_ALLY, UNTIL_LONG_REST)),
    },
    'trank-der-wasseratmung': { mechanics: potion(marker(ONE_ALLY, UNTIL_LONG_REST)) },
    'trank-des-gedankenlesens': { mechanics: potion(marker(ONE_ALLY, lasting(TEN_MINUTES))) },
    'trank-des-hellsehens': { mechanics: potion(marker(ONE_ALLY, lasting(TEN_MINUTES))) },
    'trank-des-wachstums': { mechanics: potion(effect(ONE_ALLY, lasting(TEN_MINUTES), GROWTH)) },
  },
};
