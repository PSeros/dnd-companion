import type { ItemCharges, ItemMechanics, ItemPower } from '@dnd/domain';
import { add, advantage, lasting, marker, resistance, SELF, TEN_MINUTES } from '../../spells/spellMechanics';
import {
  ALL_CHARGES,
  always,
  chargeCost,
  chosenChargeCost,
  daily,
  FREE,
  item,
  type ItemTable,
  power,
  rechargingCharges,
  spellAtWill,
  spellFor,
  withCasting,
} from '../itemMechanics';

function charged(spell: string, charges: number): ItemPower {
  return spellFor(spell, { charges });
}

/** Blitz und Feuerball wirken die großen Stäbe auf dem Grad, den der Text nennt. */
function chargedAtLevel(spell: string, charges: number, level: number): ItemPower {
  return withCasting(charged(spell, charges), { level });
}

/** Der Stab zerbricht und trifft alle in der Umgebung: Die App zählt nur, dass alle Ladungen fort sind. */
const RETRIBUTIVE_STRIKE = power('Vergeltungsschlag', ALL_CHARGES);

const PLUS_2_SPELL_ATTACKS = add('spellAttackBonus', 2);

const POWER_PASSIVE = always(
  add('armorClass', 2),
  { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 2 },
  PLUS_2_SPELL_ATTACKS,
);

const POWER_SPELLS: readonly ItemPower[] = [
  chargedAtLevel('Blitz', 5, 5),
  charged('Energiewand', 5),
  chargedAtLevel('Feuerball', 5, 5),
  charged('Kältekegel', 5),
  charged('Kugel der Unverwundbarkeit', 6),
  charged('Magisches Geschoss', 1),
  charged('Monster festhalten', 5),
  charged('Schwächestrahl', 1),
  charged('Schweben', 2),
];

/** Zauberabsorption: Der Stab erhält so viele Ladungen, wie der absorbierte Zauber Grade hat. */
const MAGI_CHARGES: ItemCharges = { ...rechargingCharges(50, '4W6+2'), gainEntered: true };

/** Stab des Magus (2014) und Stab der Magier (2024) wirken gleich; nur zwei Zauber heißen anders. */
function staffOfTheMagi(web: string, light: string): ItemMechanics {
  return item({
    passive: always(PLUS_2_SPELL_ATTACKS, advantage({ test: 'savingThrow', against: 'spells' })),
    powers: [
      chargedAtLevel('Blitz', 7, 7),
      charged('Ebenenwechsel', 7),
      charged('Eissturm', 4),
      charged('Elementar beschwören', 7),
      chargedAtLevel('Feuerball', 7, 7),
      charged('Feuerwand', 4),
      charged('Flammenkugel', 2),
      charged('Klopfen', 2),
      charged('Magie bannen', 3),
      charged(web, 2),
      charged('Telekinese', 5),
      charged('Unsichtbarkeit', 2),
      charged('Wände passieren', 5),
      ...[
        'Arkanes Schloss',
        light,
        'Magie entdecken',
        'Magierhand',
        'Schutz vor Gut und Böse',
        'Vergrößern/Verkleinern',
      ].map(spellAtWill),
      RETRIBUTIVE_STRIKE,
    ],
  });
}

const WOODLANDS_SPELLS: readonly ItemPower[] = [
  charged('Dornenwand', 6),
  charged('Erwecken', 5),
  charged('Mit Pflanzen sprechen', 3),
  charged('Mit Tieren sprechen', 1),
  charged('Rindenhaut', 2),
  charged('Tiere oder Pflanzen aufspüren', 2),
  charged('Tierfreundschaft', 1),
];

/** 2014 kostet Spurloses Gehen nichts, 2024 zwei Ladungen; die Baumgestalt heißt 2024 Baumform. */
function staffOfTheWoodlands(passWithoutTrace: ItemPower, treeForm: string): ItemMechanics {
  return item({
    passive: always(PLUS_2_SPELL_ATTACKS),
    powers: [...WOODLANDS_SPELLS, passWithoutTrace, power(treeForm, chargeCost(1))],
  });
}

/** Stäbe */
export const STAFFS: ItemTable = {
  shared: {
    'stab-der-bezauberung': {
      mechanics: item({
        powers: [
          charged('Befehl', 1),
          charged('Person bezaubern', 1),
          charged('Sprachen verstehen', 1),
          daily('Verzauberung widerstehen'),
          power('Verzauberung reflektieren', chargeCost(1)),
        ],
      }),
    },
    'stab-der-heilung': {
      mechanics: item({
        powers: [
          spellFor('Wunden heilen', { charges: 1, perLevelAbove: 1, maxLevel: 4 }),
          spellFor('Schwache Genesung', { charges: 2 }),
          spellFor('Massen-Wunden heilen', { charges: 5 }),
        ],
      }),
    },
    'stab-der-insektenschwaerme': {
      mechanics: item({
        powers: [
          charged('Insektenplage', 5),
          charged('Rieseninsekt', 4),
          // Verschleiert ist der Bereich nur für die anderen; am eigenen Bogen steht, wie lange der Schwarm bleibt.
          power('Freisetzen', chargeCost(1), marker(SELF, lasting(TEN_MINUTES))),
        ],
      }),
    },
    'stab-der-python': {
      mechanics: item({
        powers: [
          power('Werfen', FREE, { kind: 'summon', creatures: ['Riesenwürgeschlange'], count: 1, exclusive: true }),
        ],
      }),
    },
    'stab-des-feuers': {
      mechanics: item({
        passive: always(resistance('fire')),
        powers: [charged('Brennende Hände', 1), charged('Feuerball', 3), charged('Feuerwand', 4)],
      }),
    },
    'stab-des-frosts': {
      mechanics: item({
        passive: always(resistance('cold')),
        powers: [charged('Eissturm', 4), charged('Eiswand', 4), charged('Kältekegel', 5), charged('Nebelwolke', 1)],
      }),
    },
    'stab-des-schlagens': {
      mechanics: item({ powers: [power('Kraftschlag', chosenChargeCost(1, 3))] }),
    },
  },
  srd51: {
    'stab-der-macht': {
      mechanics: item({
        passive: POWER_PASSIVE,
        powers: [power('Kraftschlag', chargeCost(1)), ...POWER_SPELLS, RETRIBUTIVE_STRIKE],
      }),
    },
    'stab-der-verkuemmerung': {
      mechanics: item({ powers: [power('Verkümmerung', chargeCost(1))] }),
    },
    'stab-der-waldlande': {
      mechanics: staffOfTheWoodlands(spellAtWill('Spurloses Gehen'), 'Baumgestalt'),
    },
    'stab-des-blitzes-und-donners': {
      mechanics: item({ powers: ['Blitz', 'Schall', 'Blitzschlag', 'Donnerschlag', 'Blitz und Donner'].map(daily) }),
    },
    'stab-des-magus': { mechanics: staffOfTheMagi('Netz', 'Licht'), charges: MAGI_CHARGES },
  },
  srd521: {
    'stab-der-macht': {
      mechanics: item({ passive: POWER_PASSIVE, powers: [...POWER_SPELLS, RETRIBUTIVE_STRIKE] }),
    },
    // Im Kompendium heißt der Zauber Licht „Leicht“.
    'stab-der-magier': { mechanics: staffOfTheMagi('Spinnennetz', 'Leicht'), charges: MAGI_CHARGES },
    'stab-der-waldlande': {
      mechanics: staffOfTheWoodlands(charged('Spurloses Gehen', 2), 'Baumform'),
    },
    'stab-des-blitzes-und-donners': {
      mechanics: item({ powers: ['Blitz', 'Donner', 'Blitz und Donner', 'Blitzschlag', 'Donnerschlag'].map(daily) }),
    },
  },
};
