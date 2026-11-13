import {
  type CuratedItems,
  daily,
  item,
  manual,
  resistancePotion,
  SHARED_ITEMS,
  spellFor,
} from '../items/itemMechanics';

/** Was die App an magischen Gegenständen des SRD 5.1 rechnet, nach Kennung; alles andere bleibt Text. */
export const SRD51_ITEM_MECHANICS: CuratedItems = {
  ...SHARED_ITEMS,
  'zauberstab-der-magischen-geschosse': {
    mechanics: item({ powers: [spellFor('Magisches Geschoss', { charges: 1, perLevelAbove: 1, maxLevel: 7 })] }),
  },
  'trank-des-widerstands': { mechanics: resistancePotion() },
  'stab-des-blitzes-und-donners': {
    mechanics: item({ powers: ['Blitz', 'Schall', 'Blitzschlag', 'Donnerschlag', 'Blitz und Donner'].map(daily) }),
  },
  'handbuch-der-koerperlichen-gesundheit': { mechanics: manual('constitution', 22) },
  // Verderben der Riesen und das Werfen verlangen Einstimmung, die Typzeile nennt sie nicht.
  'hammer-des-blitzschlags': { attunement: true },
};
