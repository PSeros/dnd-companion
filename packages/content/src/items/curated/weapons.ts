import type { CreatureThreat, DamageType, EffectChange } from '@dnd/domain';
import { add, advantage, effect, lasting, marker, ONE_MINUTE, resistance, SELF } from '../../spells/spellMechanics';
import {
  always,
  chargeCost,
  daily,
  FREE,
  item,
  type ItemTable,
  passive,
  power,
  spellFor,
  thisWeaponDice,
  withCasting,
  withUses,
} from '../itemMechanics';

/** Zusatzwürfel nur gegen eine Kreaturenart: ein Hinweis am Angriff, nicht eingerechnet */
function diceAgainst(dice: string, damageType: DamageType | null, against: CreatureThreat): EffectChange {
  return { kind: 'weaponDamageDice', dice, damageType, when: 'thisWeapon', against };
}

/** Zusatzwürfel nur bei einer natürlichen 20: ein Hinweis am Angriff */
function diceOnNatural20(dice: string, damageType: DamageType | null, against?: CreatureThreat): EffectChange {
  return {
    kind: 'weaponDamageDice',
    dice,
    damageType,
    when: 'thisWeapon',
    onNatural20: true,
    ...(against === undefined ? {} : { against }),
  };
}

/** Zusatzwürfel nur bei geworfenen Angriffen (Zwergischer Wurfhammer) */
function thrownDice(dice: string, damageType: DamageType | null, against?: CreatureThreat): EffectChange {
  return {
    kind: 'weaponDamageDice',
    dice,
    damageType,
    when: 'thrownAttack',
    ...(against === undefined ? {} : { against }),
  };
}

/** Bonus, Zusatzschaden gegen Drachen und Riesen: Töter-Waffen */
function slayer(dice: string, against: CreatureThreat) {
  return { mechanics: passive(diceAgainst(dice, null, against)) };
}

/** Zusatzschaden gegen Unholde und Untote bei jedem Treffer */
function fiendAndUndeadBane(dice: string, damageType: DamageType) {
  return passive(diceAgainst(dice, damageType, 'fiendsAndUndead'));
}

/** Die Klinge macht gleißenden Schaden und hat Finesse, anders als das Langschwert */
const SUNBLADE_WEAPON = {
  damage: { dice: '1W8', type: 'radiant' as const },
  properties: ['finesse', 'versatile'] as const,
  propertiesText: 'Finesse, Vielseitig (1W10)',
};

/** Gegenstand mit Verteidiger-Schaltern: Bonus der Waffe auf die RK legen */
function defenderToggle(amount: number) {
  return {
    changes: [
      add('armorClass', amount),
      { kind: 'weaponBonus' as const, attack: -amount, damage: -amount, when: 'thisWeapon' as const },
    ],
  };
}

/** Der Wurfhammer ist ein Kriegshammer, der als Wurfwaffe taugt */
const THROWN_HAMMER = {
  properties: ['versatile', 'thrown'] as const,
  range: { normal: 6, long: 18 },
  propertiesText: 'Vielseitig (1W10), Wurfwaffe (Reichweite 6/18)',
};

/** Waffen und Munition */
export const WEAPONS: ItemTable = {
  shared: {
    'dieb-der-neun-leben': { mechanics: item({ powers: [power('Lebensentzug', chargeCost(1))] }) },
    'dolch-des-gifts': {
      mechanics: item({ powers: [withUses(power('Vergiften', FREE, marker(SELF, lasting(ONE_MINUTE))))] }),
    },
    drachentoeter: slayer('3W6', 'dragons'),
    'dreizack-der-fischherrschaft': {
      mechanics: item({
        powers: [withCasting(spellFor('Tier beherrschen', { charges: 1 }), { saveDc: 15 })],
      }),
    },
    flammenzunge: { mechanics: item({ toggles: [{ changes: [thisWeaponDice('2W6', 'fire')] }] }) },
    frostbrand: { mechanics: passive(thisWeaponDice('1W6', 'cold'), resistance('fire')) },
    gluecksklinge: {
      mechanics: item({
        passive: always({ kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 }),
        powers: [daily('Glück'), withUses(spellFor('Wunsch', { charges: 1 }))],
      }),
    },
    'heiliger-raecher': {
      mechanics: item({
        passive: [
          ...fiendAndUndeadBane('2W10', 'radiant').passive,
          ...always(advantage({ test: 'savingThrow', against: 'magic' })),
        ],
      }),
    },
    riesentoeter: slayer('2W6', 'giants'),
    sonnenklinge: {
      mechanics: passive(diceAgainst('1W8', 'radiant', 'undead')),
      weapon: SUNBLADE_WEAPON,
    },
    'streitkolben-des-terrors': { mechanics: item({ powers: [power('Woge des Terrors', chargeCost(1))] }) },
    'streitkolben-des-zusammenbruchs': { mechanics: fiendAndUndeadBane('2W6', 'radiant') },
    verteidiger: { mechanics: item({ toggles: [defenderToggle(1), defenderToggle(2), defenderToggle(3)] }) },
    'wurfspeer-des-blitzes': { mechanics: item({ powers: [daily('Blitz')] }) },
  },
  srd51: {
    'boesartige-waffe': { mechanics: passive(diceOnNatural20('2W6', null)) },
    // Verderben der Riesen und das Werfen verlangen Einstimmung, die Typzeile nennt sie nicht.
    'hammer-des-blitzschlags': {
      attunement: true,
      mechanics: item({ powers: [power('Donnerschlag', chargeCost(1))] }),
    },
    'schwert-der-schaerfe': { mechanics: passive(diceOnNatural20('4W6', 'slashing')) },
    'schwert-des-lebensentzugs': {
      mechanics: item({
        passive: always(diceOnNatural20('3W6', 'necrotic')),
        powers: [
          power('Entziehen', FREE, {
            kind: 'temporaryHitPoints',
            targets: SELF,
            amount: 'entered',
            roll: { dice: '3W6' },
          }),
        ],
      }),
    },
    'streitkolben-des-niederstreckens': {
      mechanics: passive(diceOnNatural20('2W6', 'bludgeoning'), diceOnNatural20('2W6', 'bludgeoning', 'constructs')),
    },
    'zwergischer-wurfhammer': {
      mechanics: passive(thrownDice('1W8', null), thrownDice('1W8', null, 'giants')),
      weapon: THROWN_HAMMER,
    },
  },
  srd521: {
    'boesartige-waffe': { mechanics: passive(thisWeaponDice('2W6', null)) },
    'donnernder-zweihandknueppel': {
      mechanics: item({
        passive: always(
          { kind: 'stat', stat: 'strength', operation: 'atLeast', value: 20 },
          thisWeaponDice('1W8', 'thunder'),
        ),
        powers: [daily('Erdbeben')],
      }),
    },
    'hammer-des-blitzschlags': { mechanics: item({ powers: [power('Donnerschlag', chargeCost(1))] }) },
    'kampfstab-des-akrobaten': {
      mechanics: item({
        passive: always(advantage({ test: 'abilityCheck', skill: 'acrobatics' })),
        powers: [
          withUses(power('Angriffsabwehr', FREE, effect(SELF, lasting(1), [add('armorClass', 5)])), 1, 'shortRest'),
        ],
      }),
      weapon: {
        properties: ['versatile', 'thrown'],
        range: { normal: 9, long: 36 },
        propertiesText: 'Vielseitig (1W8), Wurfwaffe (Reichweite 9/36)',
      },
    },
    'schwert-der-schaerfe': { mechanics: passive(diceOnNatural20('14', 'slashing')) },
    'schwert-der-verwundung': { mechanics: passive(thisWeaponDice('2W6', 'necrotic')) },
    'schwert-des-lebensentzugs': {
      mechanics: item({
        passive: always(diceOnNatural20('15', 'necrotic')),
        powers: [
          power('Entziehen', FREE, {
            kind: 'temporaryHitPoints',
            targets: SELF,
            amount: 'entered',
            roll: { bonus: 15 },
          }),
        ],
      }),
    },
    'streitkolben-des-niederstreckens': {
      mechanics: passive(diceOnNatural20('7', 'bludgeoning'), diceOnNatural20('7', 'bludgeoning', 'constructs')),
    },
    'waffe-der-warnung': { mechanics: passive(advantage({ test: 'initiative' })) },
    'zwergischer-wurfhammer': {
      mechanics: passive(thrownDice('1W8', 'force'), thrownDice('1W8', 'force', 'giants')),
      weapon: THROWN_HAMMER,
    },
  },
};
