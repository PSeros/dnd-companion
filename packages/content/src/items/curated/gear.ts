import { advantage, effect, lasting, marker, ONE_ALLY, ONE_MINUTE, SELF } from '../../spells/spellMechanics';
import {
  chargeCost,
  consumable,
  CONSUME,
  fixedCharges,
  item,
  type ItemTable,
  passive,
  potion,
  power,
} from '../itemMechanics';

/** Wurfgeschosse gegen Gegner: Die Wirkung bleibt Text, Werfen verbraucht ein Stück. */
const THROWN = item({ powers: [power('Werfen', CONSUME)] });

/** Gift auf eine Waffe: 2014 entscheidet der Rettungswurf des Ziels, 2024 wirkt der Zusatzschaden beim Treffer. */
const POISON_2014 = item({ powers: [power('Auftragen', CONSUME)] });
const POISON_2024 = consumable(
  'Auftragen',
  effect(ONE_ALLY, lasting(ONE_MINUTE), [{ kind: 'weaponDamageDice', dice: '1W4', damageType: 'poison' }]),
);

/** Nichtmagische Ausrüstung mit Wirkung */
export const GEAR: ItemTable = {
  shared: {
    heilerausruestung: {
      mechanics: item({ powers: [power('Stabilisieren', chargeCost(1))] }),
      charges: fixedCharges(10),
    },
    lupe: { mechanics: passive(advantage({ test: 'abilityCheck', against: 'examining' })) },
    'rammbock-tragbar': {
      mechanics: passive({
        kind: 'd20Bonus',
        scope: { test: 'abilityCheck', ability: 'strength', against: 'breakingDoors' },
        amount: 4,
      }),
    },
  },
  srd51: {
    'alchemistenfeuer-flasche': { mechanics: THROWN },
    'gegengift-phiole': {
      mechanics: potion(effect(ONE_ALLY, lasting(null), [advantage({ test: 'savingThrow', against: 'poison' })])),
    },
    'gift-einfach-phiole': { mechanics: POISON_2014 },
    'oel-flasche': { mechanics: THROWN },
    'saeure-phiole': { mechanics: THROWN },
    'weihwasser-flasche': { mechanics: THROWN },
  },
  srd521: {
    alchemistenfeuer: { mechanics: THROWN },
    decke: { mechanics: passive(advantage({ test: 'savingThrow', against: 'extremeCold' })) },
    gegengift: {
      mechanics: consumable(
        'Einnehmen',
        effect(SELF, lasting(null), [advantage({ test: 'savingThrow', against: 'poisoned' })]),
      ),
    },
    'gift-einfach': { mechanics: POISON_2024 },
    kostuem: { mechanics: passive(advantage({ test: 'abilityCheck', against: 'disguise' })) },
    oel: { mechanics: THROWN },
    // Der Vorteil gilt nur gegenüber gleichgültigen Humanoiden in 1,5 m: ein Zeichen für die Stunde.
    parfuem: { mechanics: consumable('Parfümieren', marker(SELF, lasting(null))) },
    saeure: { mechanics: THROWN },
    stange: { mechanics: passive(advantage({ test: 'abilityCheck', skill: 'athletics', against: 'jumping' })) },
    weihwasser: { mechanics: THROWN },
  },
};
