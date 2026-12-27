import type { ItemMechanics } from '@dnd/domain';
import { advantage, add, immuneTo, immunity, resistance, rolledHeal, SELF } from '../../spells/spellMechanics';
import {
  atLeast,
  chargeCost,
  fixedCharges,
  grants,
  item,
  type ItemTable,
  passive,
  passiveWhen,
  power,
  rolledStart,
  spellAtWill,
  spellDaily,
  spellFor,
  withCasting,
  withUses,
  FREE,
} from '../itemMechanics';

const PERSON_BEZAUBERN = 'Person bezaubern';

// Der Text nennt den Rettungswurf-SG 13 fest, unabhängig vom Zauber des Trägers
function charmingEyes(cost: { charges: number; perLevelAbove?: number }): ItemMechanics {
  return item({ powers: [withCasting(spellFor(PERSON_BEZAUBERN, cost), { saveDc: 13 })] });
}

/** Die Bohnen zählen als Ladungen, ihr Bestand wird beim Hinzufügen gewürfelt (3W4). */
const BEAN_CHARGES = rolledStart(fixedCharges(12), '3W4');

/** Wundersame Gegenstände von „Amulett der Ebenen“ bis „Diadem des Versengens“ */
export const WONDROUS_1: ItemTable = {
  shared: {
    'amulett-der-ebenen': { mechanics: item({ powers: [spellAtWill('Ebenenwechsel')] }) },
    'amulett-der-gesundheit': { mechanics: passive(atLeast('constitution', 19)) },
    'anhaenger-des-giftschutzes': { mechanics: passive(immunity('poison'), immuneTo('poisoned')) },
    'armschienen-der-verteidigung': { mechanics: passiveWhen('noArmorNoShield', add('armorClass', 2)) },
    'armschienen-des-bogenschuetzen': {
      mechanics: item({
        passive: [{ change: { kind: 'weaponBonus', attack: 0, damage: 2, when: 'bow' } }],
        grants: grants({ weapons: ['Langbogen, Kurzbogen'] }),
      }),
    },
    bohnenbeutel: {
      charges: BEAN_CHARGES,
      mechanics: item({ powers: [power('Bohne pflanzen', chargeCost(1))] }),
    },
    'brosche-des-abschirmens': { mechanics: passive(resistance('force')) },
    'diadem-des-versengens': {
      mechanics: item({ powers: [withCasting(spellDaily('Sengender Strahl'), { attackBonus: 5 })] }),
    },
  },
  srd51: {
    'augen-der-bezauberung': { mechanics: charmingEyes({ charges: 1 }) },
  },
  srd521: {
    'anhaenger-der-gesundheit': {
      mechanics: item({
        passive: [{ change: advantage({ test: 'savingThrow', against: 'poisoned' }) }],
        powers: [withUses(power('Heilen', FREE, rolledHeal(SELF, { dice: '2W4', bonus: 2 })))],
      }),
    },
    'augen-der-bezauberung': { mechanics: charmingEyes({ charges: 1, perLevelAbove: 1 }) },
    'augen-des-praezisen-sehens': {
      mechanics: passive(
        { kind: 'sense', sense: 'darkvision', value: 0.3 },
        advantage({ test: 'abilityCheck', skill: 'investigation', against: 'examining' }),
      ),
    },
  },
};
