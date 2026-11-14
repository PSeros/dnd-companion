import { add } from '../../spells/spellMechanics';
import {
  chargeCost,
  type CuratedItem,
  item,
  type ItemTable,
  passive,
  power,
  spellFor,
  withCasting,
} from '../itemMechanics';

/** Zauberstäbe: fast alle wirken Zauber gegen Gegner, die Eigenschaft zählt die Ladungen. */

/** Ein Zauber mit festem Rettungswurf-SG aus dem Text des Zauberstabs */
function fixedDcSpell(spell: string, charges: number, saveDc: number) {
  return withCasting(spellFor(spell, { charges }), { saveDc });
}

/** Ein Zauber, der je Grad über dem Grundgrad eine Ladung mehr kostet */
function scalingSpell(spell: string, saveDc: number, maxLevel?: number) {
  const cost = maxLevel === undefined ? { charges: 1, perLevelAbove: 1 } : { charges: 1, perLevelAbove: 1, maxLevel };
  return withCasting(spellFor(spell, cost), { saveDc });
}

/** Eine Wirkung ohne Zauber, die nur Ladungen kostet */
function chargedPower(name: string, charges: number): CuratedItem {
  return { mechanics: item({ powers: [power(name, chargeCost(charges))] }) };
}

/** Der Bonus des Zauberstabs des Kriegsmagiers gilt für Zauberangriffe, nicht für Waffen. */
function warMageWand(bonus: number): CuratedItem {
  return { mechanics: passive(add('spellAttackBonus', bonus)) };
}

function bindingSpells() {
  return [fixedDcSpell('Monster festhalten', 5, 17), fixedDcSpell('Person festhalten', 2, 17)];
}

export const WANDS: ItemTable = {
  shared: {
    'zauberstab-der-feindeslokalisierung': chargedPower('Feinde aufspüren', 1),
    'zauberstab-der-geheimnisse': chargedPower('Geheimnisse aufspüren', 1),
    'zauberstab-der-magieerkennung': {
      mechanics: item({ powers: [spellFor('Magie entdecken', { charges: 1 })] }),
    },
    'zauberstab-der-paralyse': chargedPower('Paralysestrahl', 1),
    'zauberstab-der-verwandlung': {
      mechanics: item({ powers: [fixedDcSpell('Verwandlung', 1, 15)] }),
    },
    'zauberstab-des-kriegsmagiers-1': warMageWand(1),
    'zauberstab-des-kriegsmagiers-2': warMageWand(2),
    'zauberstab-des-kriegsmagiers-3': warMageWand(3),
    'zauberstab-des-wunders': chargedPower('Wunder', 1),
  },
  srd51: {
    'zauberstab-der-angst': {
      mechanics: item({ powers: [fixedDcSpell('Befehl', 1, 15), power('Angstkegel', chargeCost(2))] }),
    },
    'zauberstab-der-bindung': {
      mechanics: item({ powers: [power('Fluchthilfe', chargeCost(1)), ...bindingSpells()] }),
    },
    'zauberstab-der-blitzschlaege': { mechanics: item({ powers: [scalingSpell('Blitz', 15)] }) },
    'zauberstab-der-feuerbaelle': { mechanics: item({ powers: [scalingSpell('Feuerball', 15)] }) },
    'zauberstab-der-magischen-geschosse': {
      mechanics: item({ powers: [spellFor('Magisches Geschoss', { charges: 1, perLevelAbove: 1, maxLevel: 7 })] }),
    },
    'zauberstab-des-netzes': { mechanics: item({ powers: [fixedDcSpell('Netz', 1, 15)] }) },
  },
  srd521: {
    'stab-der-verkuemmerung': chargedPower('Verkümmerung', 1),
    'zauberstab-der-angst': {
      mechanics: item({ powers: [fixedDcSpell('Befehl', 1, 15), fixedDcSpell('Furcht', 3, 15)] }),
    },
    'zauberstab-der-bindung': { mechanics: item({ powers: bindingSpells() }) },
    'zauberstab-der-blitzschlaege': { mechanics: item({ powers: [scalingSpell('Blitz', 15, 5)] }) },
    'zauberstab-der-feuerbaelle': { mechanics: item({ powers: [scalingSpell('Feuerball', 15, 5)] }) },
    'zauberstab-der-magischen-geschosse': {
      mechanics: item({ powers: [spellFor('Magisches Geschoss', { charges: 1, perLevelAbove: 1, maxLevel: 3 })] }),
    },
    'zauberstab-des-netzes': { mechanics: item({ powers: [fixedDcSpell('Spinnennetz', 1, 13)] }) },
  },
};
