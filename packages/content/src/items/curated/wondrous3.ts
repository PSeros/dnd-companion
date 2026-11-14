import type { ItemMechanics } from '@dnd/domain';
import { advantage, effect, lasting, SELF, speed } from '../../spells/spellMechanics';
import {
  always,
  atLeast,
  chargeCost,
  chosenChargeCost,
  CONSUME,
  fixedCharges,
  item,
  type ItemTable,
  manual,
  passive,
  power,
  rolledStart,
  spellDaily,
  spellFor,
  spellWith,
  variant,
  withCasting,
} from '../itemMechanics';

/** Je Riesenart ein fester Stärkewert; die Seltenheit der Sorte bleibt Text. */
const GIANT_STRENGTHS: readonly (readonly [string, number])[] = [
  ['Hügel', 21],
  ['Frost oder Stein', 23],
  ['Feuer', 25],
  ['Wolken', 27],
  ['Sturm', 29],
];

const GIANT_STRENGTH_BELT: ItemMechanics = item({
  variants: GIANT_STRENGTHS.map(([name, strength]) =>
    variant(name, { passive: always(atLeast('strength', strength)) }),
  ),
});

/** Die Perlen an der Kette werden beim Fund gewürfelt. */
const FIREBALL_BEADS = rolledStart(fixedCharges(9), '1W6+3');

/** Perle der Heilung: Wunden heilen als Zauber des 2. Grades */
const HEALING_BEAD = withCasting(spellDaily('Wunden heilen'), { level: 2 });

const GOLEM: ItemMechanics = item({
  powers: [
    power('Erwecken', CONSUME, {
      kind: 'summon',
      creatures: ['Eisengolem', 'Fleischgolem', 'Lehmgolem', 'Steingolem'],
      count: 1,
      exclusive: false,
    }),
  ],
});

/** Wundersame Gegenstände von „Flöte des Unheimlichen“ bis „Handschuhe des Geschossfangens“ */
export const WONDROUS_3: ItemTable = {
  shared: {
    'floete-des-unheimlichen': { mechanics: item({ powers: [power('Unheimliche Melodie', chargeCost(1))] }) },
    flugbesen: { mechanics: item({ toggles: [{ changes: [speed('fly', 15)] }] }) },
    'guertel-der-riesenstaerke': { mechanics: GIANT_STRENGTH_BELT },
    'handbuch-der-golems': { mechanics: GOLEM },
  },
  srd51: {
    // Die Flugzeit von vier Stunden bleibt Text.
    'gefluegelte-stiefel': { mechanics: item({ toggles: [{ changes: [speed('fly', 'walking')] }] }) },
    'glocke-des-oeffnens': { mechanics: item({ powers: [power('Öffnen', chargeCost(1))] }) },
    'halskette-der-anpassung': { mechanics: passive(advantage({ test: 'savingThrow', against: 'gases' })) },
    'halskette-der-feuerbaelle': {
      charges: FIREBALL_BEADS,
      mechanics: item({
        powers: [withCasting(spellFor('Feuerball', { charges: 1, perLevelAbove: 1, maxLevel: 9 }), { saveDc: 15 })],
      }),
    },
    // Alle Perlenarten je einmal; welche Perlen ein Exemplar trägt, bestimmt die SL. Die Perle der Heilung wirkt
    // Schwache Genesung oder Wunden heilen, hier zählt jeder Zauber eine eigene Anwendung.
    'halskette-der-gebetsperlen': {
      mechanics: item({
        powers: [
          spellDaily('Verbündeter aus den Ebenen'),
          spellDaily('Vollständige Genesung'),
          spellDaily('Schwache Genesung'),
          HEALING_BEAD,
          spellDaily('Brandmarkendes Niederstrecken'),
          spellDaily('Segnen'),
          spellDaily('Windwandeln'),
        ],
      }),
    },
    'handbuch-der-koerperlichen-ertuechtigung': { mechanics: manual('strength', 22) },
    'handbuch-der-koerperlichen-gesundheit': { mechanics: manual('constitution', 22) },
    'handbuch-des-schnellen-handelns': { mechanics: manual('dexterity', 22) },
  },
  srd521: {
    'gefluegelte-stiefel': {
      mechanics: item({ powers: [power('Fliegen', chargeCost(1), effect(SELF, lasting(null), [speed('fly', 9)]))] }),
    },
    'glocke-des-oeffnens': { mechanics: item({ powers: [spellFor('Klopfen', { charges: 1 })] }) },
    'halskette-der-anpassung': { mechanics: passive(advantage({ test: 'savingThrow', against: 'poisoned' })) },
    // Weitere Perlen erhöhen nur den Schaden, der Feuerball bleibt beim 3. Grad.
    'halskette-der-feuerbaelle': {
      charges: FIREBALL_BEADS,
      mechanics: item({ powers: [withCasting(spellWith('Feuerball', chosenChargeCost(1, 9)), { saveDc: 15 })] }),
    },
    // Alle Perlenarten je einmal; welche Perlen ein Exemplar trägt, bestimmt die SL.
    'halskette-der-gebetsperlen': {
      mechanics: item({
        powers: [
          spellDaily('Hüter des Glaubens'),
          spellDaily('Vollständige Genesung'),
          HEALING_BEAD,
          spellDaily('Strahlendes Niederstrecken'),
          spellDaily('Segnen'),
          spellDaily('Windwandeln'),
        ],
      }),
    },
    'handbuch-der-koerperlichen-ertuechtigung': { mechanics: manual('strength', 30) },
    'handbuch-der-koerperlichen-gesundheit': { mechanics: manual('constitution', 30) },
    'handbuch-des-schnellen-handelns': { mechanics: manual('dexterity', 30) },
    'handschuhe-des-diebstahls': {
      mechanics: passive({ kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'sleightOfHand' }, amount: 5 }),
    },
  },
};
