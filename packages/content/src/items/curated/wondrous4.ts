import type {
  Ability,
  EffectChange,
  ItemAction,
  ItemMechanics,
  ItemPassive,
  ItemPower,
  ItemVariant,
} from '@dnd/domain';
import {
  add,
  advantage,
  ANY_ALLIES,
  effect,
  heal,
  lasting,
  ONE_ALLY,
  resistance,
  SELF,
  speed,
} from '../../spells/spellMechanics';
import {
  addUpTo,
  always,
  chargeCost,
  CONSUME,
  type CuratedItem,
  fixedCharges,
  FREE,
  item,
  type ItemTable,
  passive,
  power,
  spellAtWill,
  spellDaily,
  spellFor,
  spellWith,
  variant,
  withCasting,
  withUses,
} from '../itemMechanics';

function atWill(spell: string): ItemMechanics {
  return item({ powers: [spellAtWill(spell)] });
}

/** Der Bonus gilt nur zum Klettern oder Schwimmen, nicht für jede Athletik-Probe. */
function athleticsFor(against: 'climbing' | 'swimming'): EffectChange {
  return {
    kind: 'd20Bonus',
    scope: { test: 'abilityCheck', ability: 'strength', skill: 'athletics', against },
    amount: 5,
  };
}

const SWIMMING_AND_CLIMBING = passive(
  speed('climb', 'walking'),
  speed('swim', 'walking'),
  athleticsFor('climbing'),
  athleticsFor('swimming'),
);

/** Jede Edelsteinsorte ist ein eigener gewürfelter Vorrat ohne Aufladung: Die Steine zählt der Tisch von Hand. */
function gemSpell(spell: string): ItemPower {
  return withCasting(spellWith(spell, FREE), { saveDc: 18 });
}

const RADIANCE = item({
  passive: always(resistance('fire')),
  toggles: [{ changes: [{ kind: 'weaponDamageDice', dice: '1W6', damageType: 'fire' }] }],
  powers: ['Feuerball', 'Feuerwand', 'Regenbogenspiel', 'Tageslicht'].map(gemSpell),
});

function telepathy(detectThoughts: ItemPower): ItemMechanics {
  return item({
    powers: [detectThoughts, spellDaily('Einflüsterung')].map((spell) => withCasting(spell, { saveDc: 13 })),
  });
}

function summon(creature: string, count: number): ItemAction {
  return { kind: 'summon', creatures: [creature], count, exclusive: true };
}

/**
 * Das Horn ist erst nach sieben Tagen wieder bereit: Die Ladung setzt der Tisch von Hand zurück. 2014 wird die Zahl der
 * Berserker gewürfelt, `count` ist ihre Höchstzahl.
 */
function hornOfValhalla(berserkers: readonly (readonly [string, number])[]): CuratedItem {
  return {
    charges: fixedCharges(1),
    mechanics: item({
      variants: berserkers.map(([name, count]) =>
        variant(name, { powers: [power('Blasen', chargeCost(1), summon('Berserker', count))] }),
      ),
    }),
  };
}

/** Die Hufeisen wirken am beschlagenen Reittier, nicht am Träger. */
function horseshoes(...changes: EffectChange[]): ItemMechanics {
  return item({ powers: [power('Beschlagen', FREE, effect(ONE_ALLY, lasting(null), changes))] });
}

/** Drei Dienste, wenn der erste Wurf der SL sie gewährt; die Sperre von 24 Stunden bleibt Text. */
function efreetiBottle(creature: string): CuratedItem {
  return {
    charges: fixedCharges(3),
    mechanics: item({ powers: [power('Öffnen', chargeCost(1), summon(creature, 1))] }),
  };
}

function abilityStone(name: string, ability: Ability): ItemVariant {
  return variant(name, { passive: always(addUpTo(ability, 2, 20)) });
}

/** Jede Sorte ist wählbar, auch die ohne Rechenwert: Absorption, Ernährung, Meisterschaft und Reserve bleiben Text. */
function ionStone(perception: readonly ItemPassive[]): ItemMechanics {
  return item({
    variants: [
      variant('Absorption', {}),
      abilityStone('Agilität', 'dexterity'),
      abilityStone('Erkenntnis', 'wisdom'),
      variant('Ernährung', {}),
      abilityStone('Führungskraft', 'charisma'),
      variant('Höhere Absorption', {}),
      variant('Meisterschaft', {}),
      // Der Tisch drückt am Ende jeder vollen Stunde, sofern der Träger mindestens 1 TP hat.
      variant('Regeneration', { powers: [power('Regenerieren', FREE, heal(SELF, 15))] }),
      variant('Reserve', {}),
      variant('Schutz', { passive: always(add('armorClass', 1)) }),
      abilityStone('Standhaftigkeit', 'constitution'),
      abilityStone('Stärke', 'strength'),
      abilityStone('Verstand', 'intelligence'),
      variant('Wahrnehmung', { passive: perception }),
    ],
  });
}

/** Statt des Lichts beim ersten Anzünden; das zerstört die Kerze. */
const GATE = spellWith('Tor', CONSUME);

/** Wundersame Gegenstände von „Handschuhe des Schwimmens und Kletterns“ bis „Kerze der Anrufung“ */
export const WONDROUS_4: ItemTable = {
  shared: {
    'handschuhe-des-schwimmens-und-kletterns': { mechanics: SWIMMING_AND_CLIMBING },
    'helm-der-pracht': { mechanics: RADIANCE },
    'helm-der-teleportation': { mechanics: item({ powers: [spellFor('Teleportieren', { charges: 1 })] }) },
    'helm-des-sprachenverstehens': { mechanics: atWill('Sprachen verstehen') },
    'hufeisen-der-geschwindigkeit': { mechanics: horseshoes(add('speed', 9)) },
    'hufeisen-des-zephyrs': { mechanics: horseshoes() },
    'hut-der-verkleidung': { mechanics: atWill('Selbstverkleidung') },
  },
  srd51: {
    'helm-der-telepathie': { mechanics: telepathy(spellAtWill('Gedanken wahrnehmen')) },
    'horn-von-walhalla': hornOfValhalla([
      ['Silber', 10],
      ['Messing', 15],
      ['Bronze', 20],
      ['Eisen', 25],
    ]),
    'ifriti-flasche': efreetiBottle('Ifriti'),
    ionenstein: { mechanics: ionStone([]) },
    // Vorteil für alle im Licht mit der Gesinnung der Kerze; die Brenndauer von vier Stunden bleibt Text.
    'kerze-der-anrufung': {
      mechanics: item({
        powers: [
          power(
            'Anzünden',
            FREE,
            effect(ANY_ALLIES, lasting(null), [
              advantage({ test: 'attackRoll' }),
              advantage({ test: 'abilityCheck' }),
              advantage({ test: 'savingThrow' }),
            ]),
          ),
          GATE,
        ],
      }),
    },
  },
  srd521: {
    'helm-der-telepathie': { mechanics: telepathy(spellDaily('Gedanken wahrnehmen')) },
    'horn-von-walhalla': hornOfValhalla([
      ['Silber', 2],
      ['Messing', 3],
      ['Bronze', 4],
      ['Eisen', 5],
    ]),
    // Die Anwendung verbraucht erst ein gelungener Wurf auf Arkane Kunde.
    'hut-der-vielen-zauber': {
      mechanics: item({ powers: [withUses(power('Unbekannter Zauber', FREE), 1, 'shortRest')] }),
    },
    'ifrit-flasche': efreetiBottle('Ifrit'),
    'ioun-stein': {
      mechanics: ionStone(
        always(
          advantage({ test: 'initiative' }),
          advantage({ test: 'abilityCheck', ability: 'wisdom', skill: 'perception' }),
        ),
      ),
    },
    // Der Vorteil gilt nur dem Träger im Licht: an, solange die Kerze brennt.
    'kerze-der-anrufung': { mechanics: item({ toggles: [{ changes: [advantage({})] }], powers: [GATE] }) },
  },
};
