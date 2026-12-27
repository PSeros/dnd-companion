import type { EffectChange, ItemCharges } from '@dnd/domain';
import { advantage, ANY_ALLIES, effect, lasting, rolledHeal, SELF, TEN_MINUTES } from '../../spells/spellMechanics';
import {
  always,
  daily,
  fixedCharges,
  FREE,
  item,
  type ItemTable,
  power,
  PROTECTION,
  rolledStart,
  spellAtWill,
  spellFor,
  thisWeaponDice,
  withUses,
} from '../itemMechanics';

/**
 * Zauberenergiegrade statt Ladungen: Insgesamt nimmt das Zepter höchstens 50 auf, beim Fund trägt es 1W10. Aufgeladen
 * wird um den eingetippten Grad des absorbierten Zaubers; das Wirken eigener Zauber daraus bleibt Text.
 */
const ABSORPTION_CHARGES: ItemCharges = { ...rolledStart(fixedCharges(50), '1W10'), gainEntered: true };

/** Knopf 5: gilt nur beim Durchbrechen von Türen, Barrikaden und anderen Barrieren */
const BATTERING_RAM: EffectChange = {
  kind: 'd20Bonus',
  scope: { test: 'abilityCheck', ability: 'strength', against: 'breakingDoors' },
  amount: 10,
};

/** Wie beim Ring des Schutzes +1 auf RK und Rettungswürfe, für alle Verbündeten im hellen Licht */
const PROTECTIVE_AURA = effect(
  ANY_ALLIES,
  lasting(TEN_MINUTES),
  PROTECTION.passive.map(({ change }) => change),
);

/** Zepter und Schriftrollen */
export const RODS_AND_SCROLLS: ItemTable = {
  shared: {
    zauberschriftrolle: { mechanics: item({ spellScroll: true }) },
    'zepter-der-absorption': { charges: ABSORPTION_CHARGES },
    'zepter-der-herrschaft': { mechanics: item({ powers: [daily('Gehorsam verlangen')] }) },
    // Schalter für Knopf 1 (Flammenklinge) und 5 (Rammbock); die übrigen Knöpfe wechseln die Waffe und bleiben Text.
    'zepter-der-herrschaftlichen-macht': {
      bonus: 3,
      mechanics: item({
        toggles: [{ changes: [thisWeaponDice('2W6', 'fire')] }, { changes: [BATTERING_RAM] }],
        powers: [
          daily('Lähmen'),
          withUses(power('Leben entziehen', FREE, rolledHeal(SELF, { dice: '4W6', half: true }))),
          daily('Terrorisieren'),
        ],
      }),
    },
    'zepter-der-wachsamkeit': {
      mechanics: item({
        passive: always(advantage({ test: 'abilityCheck', skill: 'perception' }), advantage({ test: 'initiative' })),
        powers: [
          spellAtWill('Gift und Krankheit entdecken'),
          spellAtWill('Gutes und Böses entdecken'),
          spellAtWill('Magie entdecken'),
          spellAtWill('Unsichtbares sehen'),
          withUses(power('Schützende Aura', FREE, PROTECTIVE_AURA)),
        ],
      }),
    },
  },
  srd51: {},
  srd521: {
    'zepter-der-auferstehung': {
      mechanics: item({
        powers: [spellFor('Heilung', { charges: 1 }), spellFor('Auferstehung', { charges: 5 })],
      }),
    },
  },
};
