import type { ItemAction, ItemMechanics, ItemPower } from '@dnd/domain';
import {
  advantage,
  ANY_ALLIES,
  concentration,
  lasting,
  marker,
  resistance,
  SELF,
  withCondition,
} from '../../spells/spellMechanics';
import {
  atLeast,
  chargeCost,
  consumable,
  type CuratedItems,
  FREE,
  type ItemTable,
  item,
  passive,
  power,
  spellAtWill,
  spellDaily,
  variant,
  withUses,
  weightlessContainer,
} from '../itemMechanics';

const DUST_THROWN = 'Werfen';

/** Wirkung (Rettungswurf, kampfunfähig) trifft Gegner und Werfer; die App zieht nur das Stück ab. */
const CHOKING_DUST = consumable(DUST_THROWN);

/** Die Dauer ist gewürfelt (2W4 Minuten) und läuft deshalb ohne Rundenzahl. */
const DISAPPEARING_DUST = consumable(DUST_THROWN, withCondition(marker(ANY_ALLIES, lasting(null)), 'invisible'));

const SUMMON_EARTH_ELEMENTAL: ItemAction = {
  kind: 'summon',
  creatures: ['Erdelementar'],
  count: 1,
  exclusive: false,
};

function earthStone(...extra: ItemAction[]): ItemMechanics {
  return item({ powers: [withUses(power('Herbeirufen', FREE, SUMMON_EARTH_ELEMENTAL, ...extra))] });
}

const LUCKSTONE: ItemMechanics = passive(
  { kind: 'd20Bonus', scope: { test: 'abilityCheck' }, amount: 1 },
  { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 },
);

const MINIMUM_WALKING_SPEED: ItemMechanics = passive({
  kind: 'stat',
  stat: 'speed',
  operation: 'atLeast',
  value: 9,
});

const DOUBLED_SPEED: ItemMechanics = item({
  toggles: [{ changes: [{ kind: 'stat', stat: 'speed', operation: 'multiply', value: 2 }] }],
});

const SPELL_ATTACK_PLUS_TWO: ItemMechanics = passive({
  kind: 'stat',
  stat: 'spellAttackBonus',
  operation: 'add',
  value: 2,
});

/** Der Talisman zählt nur die Ladung; die Wirkung gegen Gegner bleibt Text. */
function talisman(name: string): ItemMechanics {
  return item({ passive: SPELL_ATTACK_PLUS_TWO.passive, powers: [power(name, chargeCost(1))] });
}

function summonOne(creatures: readonly string[]): ItemAction {
  return { kind: 'summon', creatures, count: 1, exclusive: false };
}

/** Drei Wesen je Morgengrauen; die Runde würfelt mit dem W8 und wählt das Wesen */
function pullFluff(creatures: readonly string[]): readonly ItemPower[] {
  return [withUses(power('Herausziehen', FREE, summonOne(creatures)), 3)];
}

const TRICK_BAG: ItemMechanics = item({
  variants: [
    variant('Grau', {
      powers: pullFluff([
        'Wiesel',
        'Riesenratte',
        'Dachs',
        'Eber',
        'Panther',
        'Riesendachs',
        'Schreckenswolf',
        'Riesenelch',
      ]),
    }),
    variant('Rostfarben', {
      powers: pullFluff(['Ratte', 'Eule', 'Dogge', 'Ziege', 'Riesenziege', 'Rieseneber', 'Löwe', 'Braunbär']),
    }),
    variant('Beige', {
      powers: pullFluff([
        'Schakal',
        'Menschenaffe',
        'Pavian',
        'Axtschnabel',
        'Schwarzbär',
        'Riesenwiesel',
        'Riesenhyäne',
        'Tiger',
      ]),
    }),
  ],
});

const SHARED: CuratedItems = {
  'staub-des-niesens-und-erstickens': { mechanics: CHOKING_DUST },
  'staub-des-verschwindens': { mechanics: DISAPPEARING_DUST },
  'stein-des-gluecks-gluecksstein': { mechanics: LUCKSTONE },
  'stiefel-der-geschwindigkeit': { mechanics: DOUBLED_SPEED },
  'stiefel-der-winterlande': { mechanics: passive(resistance('cold')) },
  'stiefel-des-schreitens-und-springens': { mechanics: MINIMUM_WALKING_SPEED },
  'stiefel-des-schwebens': { mechanics: item({ powers: [spellAtWill('Schweben')] }) },
  'stirnband-der-intelligenz': { mechanics: passive(atLeast('intelligence', 19)) },
  'tragbares-loch': { container: weightlessContainer(null, null) },
  trickbeutel: { mechanics: TRICK_BAG },
};

/** Wundersame Gegenstände von „Staub des Niesens und Erstickens“ bis „Trickbeutel“ */
export const WONDROUS_7: ItemTable = {
  shared: SHARED,
  srd51: {
    // Der Stein wirkt wie der Zauber, also mit Konzentration
    'stein-der-erdelementar-herrschaft': { mechanics: earthStone(marker(SELF, concentration(null))) },
    // Der Vorteil gilt nur für Würfe, die geräuschlose Bewegung voraussetzen
    'stiefel-der-elfen': {
      mechanics: passive(advantage({ test: 'abilityCheck', skill: 'stealth', against: 'silentMovement' })),
    },
    'talisman-des-absolut-boesen': { mechanics: talisman('Spalt öffnen') },
    'talisman-des-reinen-guten': { mechanics: talisman('Spalt öffnen') },
  },
  srd521: {
    'stein-der-erdelementar-herrschaft': { mechanics: earthStone() },
    'steine-der-verstaendigung': { mechanics: item({ powers: [spellDaily('Verständigung')] }) },
    'stiefel-der-elfen': { mechanics: passive(advantage({ test: 'abilityCheck', skill: 'stealth' })) },
    'talisman-des-absolut-boesen': { mechanics: talisman('Absolutes Ende') },
    'talisman-des-nichts': {
      mechanics: passive(advantage({ test: 'abilityCheck', skill: 'arcana', against: 'sphereOfAnnihilation' })),
    },
    'talisman-des-reinen-guten': { mechanics: talisman('Reiner Tadel') },
  },
};
