import { type ItemAction, type ItemMechanics, type ItemPower } from '@dnd/domain';
import { add, advantage, cure, lasting, marker, ONE_ALLY, rolledHeal, SELF, speed } from '../../spells/spellMechanics';
import {
  chargeCost,
  fixedCharges,
  FREE,
  type ItemTable,
  item,
  passive,
  power,
  rechargingCharges,
  rolledStart,
  spellFor,
  withCasting,
  withUses,
  weightlessContainer,
} from '../itemMechanics';

/** Einmal je Morgengrauen einen Elementar herbeirufen; Dauer und Konzentration bleiben Text. */
function elementalVessel(creature: string): ItemMechanics {
  const summon: ItemAction = { kind: 'summon', creatures: [creature], count: 1, exclusive: true };
  return item({ powers: [withUses(power('Beschwören', FREE, summon))] });
}

/** Die Gesinnungsbindung beim Einstimmen bleibt Text. */
function archmageRobe(name: string): ItemMechanics {
  return item({
    passive: [
      { change: add('spellSaveDc', 2) },
      { change: add('spellAttackBonus', 2) },
      { change: advantage({ test: 'savingThrow', against: 'magic' }) },
      // Nur ohne Rüstung, sonst nähme die App die beste Formel auch neben angelegter Rüstung
      {
        change: { kind: 'armorClassFormula', formula: { name, base: 15, abilities: ['dexterity'] } },
        when: 'noArmor',
      },
    ],
  });
}

const DARKVISION_36 = { kind: 'sense', sense: 'darkvision', value: 36 } as const;
const TRUESIGHT_36 = { kind: 'sense', sense: 'truesight', value: 36 } as const;
/** Der Vorteil gilt nur für Wahrnehmung per Sicht: ein Hinweis */
const ALL_AROUND_SIGHT = advantage({ test: 'abilityCheck', skill: 'perception', against: 'sight' });

const SAVE_BONUS = { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 } as const;

const STARS: ItemPower = withCasting(spellFor('Magisches Geschoss', { charges: 1 }), { level: 5 });

/** Die Reaktion entscheidet der Tisch; die App zählt die Ladung. */
const PRESERVATION: ItemPower = power('Erhaltung', chargeCost(1));

const SPELL_ADVANTAGE = advantage({ test: 'savingThrow', against: 'spells' });

const DUST_OF_DRYNESS: ItemMechanics = item({ powers: [power('Streuen', chargeCost(1))] });

/** Wundersame Gegenstände von „Praktischer Rucksack“ bis „Staub der Trockenheit“ */
export const WONDROUS_6: ItemTable = {
  shared: {
    'robe-der-schillernden-farben': {
      mechanics: item({ powers: [power('Schillern', chargeCost(1), marker(SELF, lasting(1)))] }),
      charges: rechargingCharges(3, '1W3'),
    },
    'robe-der-sterne': {
      mechanics: item({ passive: [{ change: SAVE_BONUS }], powers: [STARS] }),
      charges: rechargingCharges(6, '1W6'),
    },
    'schuhe-des-spinnenkletterns': { mechanics: passive(speed('climb', 'walking')) },
    'staub-der-trockenheit': {
      mechanics: DUST_OF_DRYNESS,
      charges: rolledStart(fixedCharges(10), '1W6+4'),
    },
  },
  srd51: {
    'praktischer-rucksack': { container: weightlessContainer(2.5, 60) },
    'rauchfass-der-luftelementar-herrschaft': { mechanics: elementalVessel('Luftelementar') },
    'restaurative-salbe': {
      mechanics: item({
        powers: [
          power(
            'Einnehmen',
            chargeCost(1),
            rolledHeal(ONE_ALLY, { dice: '2W8', bonus: 2 }),
            cure(ONE_ALLY, ['poisoned'], 'all'),
          ),
        ],
      }),
      charges: rolledStart(fixedCharges(5), '1W4+1'),
    },
    'robe-der-augen': { mechanics: passive(ALL_AROUND_SIGHT, DARKVISION_36) },
    'robe-des-erzmagiers': { mechanics: archmageRobe('Robe des Erzmagiers') },
    'schale-der-wasserelementar-herrschaft': { mechanics: elementalVessel('Wasserelementar') },
    'skarabaeus-des-schutzes': {
      mechanics: item({ passive: [{ change: SPELL_ADVANTAGE }], powers: [PRESERVATION] }),
    },
  },
  srd521: {
    // Zwei Seitentaschen je 100 kg, die mittlere 250 kg
    'praktischer-rucksack': { container: weightlessContainer(2.5, 450) },
    'rauchfass-der-luftelementar-herrschaft': { mechanics: elementalVessel('Luftelementar') },
    'robe-der-augen': { mechanics: passive(ALL_AROUND_SIGHT, DARKVISION_36, TRUESIGHT_36) },
    'robe-der-erzmagier': { mechanics: archmageRobe('Robe der Erzmagier') },
    'schale-der-wasserelementar-herrschaft': { mechanics: elementalVessel('Wasserelementar') },
    'skarabaeus-des-schutzes': {
      mechanics: item({
        passive: [{ change: add('armorClass', 1) }, { change: SPELL_ADVANTAGE }],
        powers: [PRESERVATION],
      }),
    },
  },
};
