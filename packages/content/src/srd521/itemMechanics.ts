import {
  type CuratedItems,
  daily,
  item,
  manual,
  resistancePotion,
  SHARED_ITEMS,
  spellFor,
} from '../items/itemMechanics';

/** Was die App an magischen Gegenständen des SRD 5.2.1 rechnet, nach Kennung; alles andere bleibt Text. */
export const SRD521_ITEM_MECHANICS: CuratedItems = {
  ...SHARED_ITEMS,
  'zauberstab-der-magischen-geschosse': {
    mechanics: item({ powers: [spellFor('Magisches Geschoss', { charges: 1, perLevelAbove: 1, maxLevel: 3 })] }),
  },
  'trank-der-resistenz': { mechanics: resistancePotion() },
  'stab-des-blitzes-und-donners': {
    mechanics: item({ powers: ['Blitz', 'Donner', 'Blitz und Donner', 'Blitzschlag', 'Donnerschlag'].map(daily) }),
  },
  'handbuch-der-koerperlichen-gesundheit': { mechanics: manual('constitution', 30) },
  // +2 auf die Rüstungsklasse nur gegen Fernkampfangriffe
  'pfeilfangender-schild': { bonus: null },
};
