import { type ItemAction, type ItemPower } from '@dnd/domain';
import { advantage, effect, lasting, SELF, TEN_MINUTES } from '../../spells/spellMechanics';
import {
  type CuratedItem,
  chargeCost,
  chosenChargeCost,
  CONSUME,
  FREE,
  item,
  type ItemTable,
  power,
  spellAtWill,
  variant,
  withUses,
  weightlessContainer,
} from '../itemMechanics';

/** Wundersame Gegenstände von „Dimensionsfesseln“ bis „Flöte des Rattenfängers“ */

function summon(...creatures: string[]): ItemAction {
  return { kind: 'summon', creatures, count: 1, exclusive: true };
}

/** Die Wiederverwendung nach Tagen bleibt Text, deshalb hat die Figur keinen Vorrat. */
function animate(...actions: ItemAction[]): ItemPower {
  return power('Beleben', FREE, ...actions);
}

function figurine(name: string, creature: string, ...extra: ItemPower[]) {
  return variant(name, { powers: [animate(summon(creature)), ...extra] });
}

/** Die Löwen gibt es nur als Paar; eine Figur oder beide werden lebendig. */
const GOLDEN_LIONS = variant('Goldene Löwen', {
  powers: [animate({ kind: 'summon', creatures: ['Löwe'], count: 2, exclusive: true })],
});

/** Der Wertekasten der Riesenfliege fehlt im Bestiarium; die Figur zählt nur das Benutzen. */
const EBONY_FLY = variant('Ebenholz-Fliege', { powers: [animate()] });

function figurines(names: { raven: string; horse: string }): CuratedItem {
  return {
    charges: null,
    mechanics: item({
      variants: [
        figurine('Bronze-Greif', 'Greif'),
        EBONY_FLY,
        figurine('Ziege des Reisens', 'Reitpferd'),
        figurine('Ziege der Mühsal', 'Riesenziege'),
        figurine('Ziege des Schreckens', 'Riesenziege'),
        GOLDEN_LIONS,
        figurine('Marmor-Elefant', 'Elefant'),
        figurine(names.horse, 'Nachtmahr'),
        figurine('Onyx-Hund', 'Dogge'),
        figurine('Serpentin-Eule', 'Rieseneule'),
        figurine(names.raven, 'Rabe', spellAtWill('Tierbote')),
      ],
    }),
  };
}

const ELEMENTAL_GEMS: readonly (readonly [string, string])[] = [
  ['Gelber Diamant', 'Erdelementar'],
  ['Roter Korund', 'Feuerelementar'],
  ['Blauer Saphir', 'Luftelementar'],
  ['Smaragd', 'Wasserelementar'],
];

const ELEMENTAL_GEM: CuratedItem = {
  mechanics: item({
    variants: ELEMENTAL_GEMS.map(([gem, elemental]) =>
      variant(gem, { powers: [power('Zerbrechen', CONSUME, summon(elemental))] }),
    ),
  }),
};

/** Das erste Befehlswort kostet nichts und leuchtet nur; die beiden Strahlen wirken gegen Gegner. */
const BRILLIANCE: CuratedItem = {
  mechanics: item({
    powers: [power('Strahl', chargeCost(1)), power('Kegel', chargeCost(5))],
  }),
};

const SEEING: CuratedItem = {
  mechanics: item({
    powers: [
      power(
        'Hindurchsehen',
        chargeCost(1),
        effect(SELF, lasting(TEN_MINUTES), [{ kind: 'sense', sense: 'truesight', value: 36 }]),
      ),
    ],
  }),
};

/** Wirkt nur gegen ein Ziel; die App zählt den Tagesvorrat. */
const IRON_BANDS: CuratedItem = {
  mechanics: item({ powers: [withUses(power('Werfen', FREE))] }),
};

const FIRE_BRAZIER: CuratedItem = {
  mechanics: item({
    powers: [withUses(power('Herbeirufen', FREE, summon('Feuerelementar')))],
  }),
};

/** Ein Schwarm je Ladung; er steht erst nach gewonnenem Vergleich unter Kontrolle, deshalb keine Beschwörung. */
const RAT_CATCHER_FLUTE: CuratedItem = {
  mechanics: item({ powers: [power('Rattenschwarm rufen', chosenChargeCost(1, 3))] }),
};

export const WONDROUS_2: ItemTable = {
  shared: {
    // Drei Fächer nach Stückzahl statt Gewicht; der Köcher wiegt nie mehr als ein Kilogramm.
    'effizienter-koecher': { container: weightlessContainer(1, null) },
    'edelstein-der-helligkeit': BRILLIANCE,
    'edelstein-des-sehens': SEEING,
    'elementarer-edelstein': ELEMENTAL_GEM,
    'floete-des-rattenfaengers': RAT_CATCHER_FLUTE,
  },
  srd51: {
    'eisenbaender-des-bindens': IRON_BANDS,
    elfenumhang: {
      mechanics: item({
        toggles: [{ changes: [advantage({ test: 'abilityCheck', skill: 'stealth' })] }],
      }),
    },
    'feuerschale-der-feuerelementar-herrschaft': FIRE_BRAZIER,
    'figur-der-wundersamen-kraft': figurines({ raven: 'Silber-Rabe', horse: 'Obsidianpferd' }),
  },
  srd521: {
    eisenbaender: IRON_BANDS,
    'feuerschale-der-feuerelementar-herrschaft': FIRE_BRAZIER,
    'figur-der-wundersamen-kraft': figurines({ raven: 'Silberrabe', horse: 'Obsidian-Pferd' }),
  },
};
