import { type EffectChange } from '@dnd/domain';
import { advantage, lasting, marker, resistance, SELF, speed, withCondition } from '../../spells/spellMechanics';
import {
  addUpTo,
  chargeCost,
  chosenChargeCost,
  CONSUME,
  type CuratedItem,
  fixedCharges,
  item,
  type ItemTable,
  passive,
  power,
  PROTECTION,
  rechargingCharges,
  rolledStart,
  spellDaily,
  spellFor,
  withCasting,
} from '../itemMechanics';

const STEALTH_ADVANTAGE = advantage({ test: 'abilityCheck', skill: 'stealth' });
const POISON_RESISTANCE = resistance('poison');
const DARKVISION_18: EffectChange = { kind: 'sense', sense: 'darkvision', value: 18 };

/** Der Tisch prüft das dämmrige Licht und die Hände an den Säumen. */
const BAT_CLOAK: CuratedItem = {
  mechanics: item({
    passive: [{ change: STEALTH_ADVANTAGE }],
    toggles: [{ changes: [speed('fly', 12)] }],
    powers: [spellDaily('Verwandlung')],
  }),
};

function spiderCloak(webSpell: string): CuratedItem {
  return {
    mechanics: item({
      passive: [{ change: POISON_RESISTANCE }, { change: speed('climb', 'walking') }],
      powers: [withCasting(spellDaily(webSpell), { saveDc: 13 })],
    }),
  };
}

/** Eine Stunde; das vorzeitige Ende (Kapuze ab, Umhang abgelegt) beendet der Tisch von Hand. */
const INVISIBILITY_CLOAK: CuratedItem = {
  mechanics: item({
    powers: [power('Unsichtbar werden', chargeCost(1), withCondition(marker(SELF, lasting(null)), 'invisible'))],
  }),
};

const WIND_FAN: CuratedItem = {
  mechanics: item({ powers: [withCasting(spellDaily('Windstoß'), { saveDc: 13 })] }),
};

/** Nur die Konstitution wird bis 20 angehoben; Vorteil gegen Gift und Zwerge zeigt der Bogen als Hinweis. */
function dwarvenBelt(poisonThreat: 'poison' | 'poisoned'): CuratedItem {
  return {
    mechanics: passive(
      addUpTo('constitution', 2, 20),
      advantage({ test: 'abilityCheck', ability: 'charisma', skill: 'persuasion', against: 'dwarves' }),
      POISON_RESISTANCE,
      advantage({ test: 'savingThrow', against: poisonThreat }),
      DARKVISION_18,
    ),
  };
}

/** Nur 2014 nennt einen festen SG für Ebenenwechsel. */
const PLANE_CUBE_2014: CuratedItem = {
  mechanics: item({
    powers: [spellFor('Tor', { charges: 1 }), withCasting(spellFor('Ebenenwechsel', { charges: 1 }), { saveDc: 17 })],
  }),
};

const PLANE_CUBE_2024: CuratedItem = {
  mechanics: item({ powers: [spellFor('Tor', { charges: 1 }), spellFor('Ebenenwechsel', { charges: 1 })] }),
};

const FORCE_CUBE_2024_SPELLS: readonly (readonly [string, number])[] = [
  ['Magierrüstung', 1],
  ['Schild', 1],
  ['Winzige Hütte', 3],
  ['Privates Heiligtum', 4],
  ['Unverwüstliche Sphäre', 4],
  ['Energiewand', 5],
];

/** Der Rettungswurf-SG 17 steht im Einleitungstext und gilt für alle Zauber. */
const FORCE_CUBE_2024: CuratedItem = {
  mechanics: item({
    powers: FORCE_CUBE_2024_SPELLS.map(([spell, charges]) => withCasting(spellFor(spell, { charges }), { saveDc: 17 })),
  }),
};

/** Seite 6 kostet nichts und beendet nur die Barriere. */
const FORCE_CUBE_2014: CuratedItem = {
  mechanics: item({ powers: [power('Seite drücken', chosenChargeCost(1, 5))] }),
  charges: rechargingCharges(36, '1W20'),
};

/** Wunderfarben und Lösungsmittel 2024 zählen ihre Vorräte als Ladungen ohne Aufladung. */
const SOLVENT_2024: CuratedItem = {
  mechanics: item({ powers: [power('Ausgießen', chargeCost(1))] }),
  charges: rolledStart(fixedCharges(7), '1W6+1'),
};

const PAINT_2024: CuratedItem = {
  mechanics: item({ powers: [power('Malen', chargeCost(1))] }),
  charges: rolledStart(fixedCharges(4), '1W4'),
};

/** Wundersame Gegenstände von „Umhang der Elfen“ bis „Zwergischer Gürtel“ */
export const WONDROUS_8: ItemTable = {
  shared: {
    'umhang-der-fledermaus': BAT_CLOAK,
    'umhang-des-scharlatans': { mechanics: item({ powers: [spellDaily('Dimensionstür')] }) },
    'umhang-des-schutzes': { mechanics: PROTECTION },
    windfaecher: WIND_FAN,
    zauberfluegel: { mechanics: item({ toggles: [{ changes: [speed('fly', 18)] }] }) },
  },
  srd51: {
    'umhang-der-spinnentiere': spiderCloak('Netz'),
    'umhang-des-mantarochens': { mechanics: item({ toggles: [{ changes: [speed('swim', 18)] }] }) },
    'universelles-loesungsmittel': { mechanics: item({ powers: [power('Ausgießen', CONSUME)] }) },
    'wuerfel-der-ebenen': PLANE_CUBE_2014,
    'wuerfel-der-kraft': FORCE_CUBE_2014,
    zwergenguertel: dwarvenBelt('poison'),
  },
  srd521: {
    'umhang-der-elfen': { mechanics: passive(STEALTH_ADVANTAGE) },
    'umhang-der-spinnentiere': spiderCloak('Spinnennetz'),
    'umhang-der-unsichtbarkeit': INVISIBILITY_CLOAK,
    'umhang-des-mantarochens': { mechanics: passive(speed('swim', 18)) },
    'universelles-loesungsmittel': SOLVENT_2024,
    'wuerfel-der-ebenen': PLANE_CUBE_2024,
    'wuerfel-der-kraft': FORCE_CUBE_2024,
    wunderfarben: PAINT_2024,
    'zwergischer-guertel': dwarvenBelt('poisoned'),
  },
};
