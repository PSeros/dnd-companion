import type { ActionDuration, DamageType, EffectChange, ItemMechanics, ItemVariant } from '@dnd/domain';
import {
  ANY_ALLIES,
  advantage,
  concentration,
  disadvantage,
  effect,
  immunity,
  lasting,
  marker,
  ONE_MINUTE,
  PHYSICAL_RESISTANCES,
  resistance,
  SELF,
  TEN_MINUTES,
  UNTIL_LONG_REST,
} from '../../spells/spellMechanics';
import {
  always,
  daily,
  FREE,
  item,
  type ItemTable,
  power,
  RESISTANCE_TYPES,
  variant,
  withUses,
} from '../itemMechanics';

/** Je Schadensart eine Sorte; der SL wählt oder würfelt sie beim Erwerb. */
function resistanceArmor(): ItemMechanics {
  return item({
    variants: RESISTANCE_TYPES.map(([name, damageType]) => variant(name, { passive: always(resistance(damageType)) })),
  });
}

const DRAGON_RESISTANCES: readonly (readonly [string, DamageType])[] = [
  ['Blau', 'lightning'],
  ['Bronze', 'lightning'],
  ['Gold', 'fire'],
  ['Grün', 'poison'],
  ['Kupfer', 'acid'],
  ['Messing', 'fire'],
  ['Rot', 'fire'],
  ['Schwarz', 'acid'],
  ['Silber', 'cold'],
  ['Weiß', 'cold'],
];

// Die Furchterregende Präsenz (nur 2014) bleibt Text: Es gibt keinen Hinweis nur für sie.
function dragonScaleMail(): ItemMechanics {
  return item({
    passive: always(advantage({ test: 'savingThrow', against: 'dragonBreath' })),
    powers: [daily('Drachen erspüren')],
    variants: DRAGON_RESISTANCES.map(([name, damageType]) =>
      variant(name, { passive: always(resistance(damageType)) }),
    ),
  });
}

const VULNERABLE_DAMAGE: readonly (readonly [string, DamageType, readonly DamageType[]])[] = [
  ['Hieb', 'slashing', ['piercing', 'bludgeoning']],
  ['Stich', 'piercing', ['slashing', 'bludgeoning']],
  ['Wucht', 'bludgeoning', ['slashing', 'piercing']],
];

function vulnerability(damageType: DamageType): EffectChange {
  return { kind: 'damageDefense', defense: 'vulnerability', damageType };
}

// Der Fluch hält nach dem Ablegen an, darum ein Knopf statt eines passiven Werts
function vulnerabilityVariant(name: string, resisted: DamageType, vulnerable: readonly DamageType[]): ItemVariant {
  return variant(name, {
    passive: always(resistance(resisted)),
    powers: [power('Fluch', FREE, effect(SELF, lasting(null), vulnerable.map(vulnerability)))],
  });
}

function vulnerabilityArmor(): ItemMechanics {
  return item({
    variants: VULNERABLE_DAMAGE.map(([name, resisted, vulnerable]) => vulnerabilityVariant(name, resisted, vulnerable)),
  });
}

// 2014 gilt die Resistenz nur gegen nichtmagischen Schaden; das kann die App nicht trennen (wie bei Steinhaut).
function invulnerabilityArmor(): ItemMechanics {
  const immune = [immunity('bludgeoning'), immunity('piercing'), immunity('slashing')];
  return item({
    passive: always(...PHYSICAL_RESISTANCES),
    powers: [withUses(power('Unverwundbar werden', FREE, effect(SELF, lasting(TEN_MINUTES), immune)))],
  });
}

/** Wirkung des Zaubers Ätherische Gestalten, aber nur auf den Träger */
function etherealArmor(duration: ActionDuration): ItemMechanics {
  return item({ powers: [withUses(power('Ätherisch werden', FREE, marker(SELF, duration)))] });
}

/** Rüstungen und Schilde */
export const ARMOR: ItemTable = {
  shared: {
    mithralruestung: { mechanics: item({ unhinderedArmor: true }) },
    'belebter-schild': { mechanics: item({ powers: [power('Beleben', FREE, marker(SELF, lasting(ONE_MINUTE)))] }) },
    daemonenruestung: {
      mechanics: item({
        passive: always(
          disadvantage({ test: 'attackRoll', against: 'demons' }),
          disadvantage({ test: 'savingThrow', against: 'demons' }),
        ),
      }),
    },
    drachenschuppenpanzer: { mechanics: dragonScaleMail() },
    'ruestung-der-verwundbarkeit': { mechanics: vulnerabilityArmor() },
    'ruestung-der-unverwundbarkeit': { mechanics: invulnerabilityArmor() },
    zauberabwehrschild: { mechanics: item({ passive: always(advantage({ test: 'savingThrow', against: 'magic' })) }) },
  },
  srd51: {
    'ruestung-des-widerstands': { mechanics: resistanceArmor() },
    'ritterruestung-der-koerperlosigkeit': { mechanics: etherealArmor(lasting(TEN_MINUTES)) },
  },
  srd521: {
    // +2 auf die Rüstungsklasse nur gegen Fernkampfangriffe
    'pfeilfangender-schild': { bonus: null },
    'ruestung-der-resistenz': { mechanics: resistanceArmor() },
    'ritterruestung-der-koerperlosigkeit': { mechanics: etherealArmor(UNTIL_LONG_REST) },
    'schild-des-kavaliers': {
      mechanics: item({
        powers: [withUses(power('Schützende Barriere', FREE, marker(ANY_ALLIES, concentration(ONE_MINUTE))))],
      }),
    },
    waechterschild: {
      mechanics: item({
        passive: always(advantage({ test: 'initiative' }), advantage({ test: 'abilityCheck', skill: 'perception' })),
      }),
    },
  },
};
