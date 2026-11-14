import { advantage } from '../../spells/spellMechanics';
import {
  atLeast,
  chargeCost,
  consumable,
  daily,
  fixedCharges,
  item,
  type ItemTable,
  manual,
  passive,
  power,
  rechargingCharges,
  rolledStart,
  spellAtWill,
  spellDaily,
  spellFor,
  variant,
  withCasting,
  weightlessContainer,
} from '../itemMechanics';

const SCRYING = withCasting(spellAtWill('Ausspähung'), { saveDc: 17 });

// 2014: eine Kugel mit drei legendären Sorten, die Sorte wählt man beim Hinzufügen. Wahrer Blick gilt nur um den
// Sensor der Ausspähung, nicht am Charakter, und bleibt darum Text.
const CRYSTAL_BALL_2014 = item({
  powers: [SCRYING],
  variants: [
    variant('Gedankenlesen', {
      powers: [withCasting(spellAtWill('Gedanken wahrnehmen'), { saveDc: 17 })],
    }),
    variant('Telepathie', { powers: [withCasting(spellDaily('Einflüsterung'), { saveDc: 17 })] }),
    variant('Wahrer Blick', {}),
  ],
});

// 2024: je Sorte ein eigener Gegenstand
const CRYSTAL_BALL_2024 = item({ powers: [SCRYING] });
const CRYSTAL_BALL_MIND_READING = item({
  powers: [SCRYING, withCasting(spellAtWill('Gedanken wahrnehmen'), { saveDc: 17 })],
});
const CRYSTAL_BALL_TELEPATHY = item({
  powers: [SCRYING, withCasting(spellDaily('Einflüsterung'), { saveDc: 17 })],
});

// Die Zauber gehen nur, solange man die Kugel kontrolliert; das entscheidet die SL.
function dragonOrb(healing: ReturnType<typeof spellFor>) {
  return item({
    powers: [
      withCasting(spellFor('Ausspähung', { charges: 3 }), { saveDc: 18 }),
      spellAtWill('Magie entdecken'),
      spellFor('Tageslicht', { charges: 1 }),
      spellFor('Todesschutz', { charges: 2 }),
      healing,
    ],
  });
}

const SPELL_RESISTANCE = passive(advantage({ test: 'savingThrow', against: 'spells' }));

const THOUGHTS_MEDALLION = item({
  powers: [withCasting(spellFor('Gedanken wahrnehmen', { charges: 1 }), { saveDc: 13 })],
});

// Beim Fund liegen 1W4+4 Perlen vor, die Höchstzahl ist der größte Wurf.
const POWER_PEARLS = rolledStart(fixedCharges(8), '1W4+4');

/** Wundersame Gegenstände von „Kristallkugel“ bis „Perle der Macht“ */
export const WONDROUS_5: ItemTable = {
  shared: {
    nachtbrille: { mechanics: passive({ kind: 'sense', sense: 'darkvision', value: 18 }) },
    'panzerhandschuhe-der-ogerkraft': { mechanics: passive(atLeast('strength', 19)) },
    'perle-der-kraft': {
      charges: POWER_PEARLS,
      mechanics: item({ powers: [power('Werfen', chargeCost(1))] }),
    },
    'perle-der-macht': {
      // Der Zauberplatz selbst wird von Hand zurückgesetzt.
      mechanics: item({ powers: [daily('Zauberplatz zurückerhalten')] }),
    },
  },
  srd51: {
    'nimmervoller-beutel': { container: weightlessContainer(7.5, 250) },
    kristallkugel: { mechanics: CRYSTAL_BALL_2014 },
    'kugel-der-drachen': {
      mechanics: dragonOrb(withCasting(spellFor('Wunden heilen', { charges: 3 }), { level: 5 })),
    },
    'leitfaden-der-fuehrungskraft-und-der-einflussnahme': { mechanics: manual('charisma', 22) },
    'leitfaden-des-klaren-denkens': { mechanics: manual('intelligence', 22) },
    'leitfaden-des-verstaendnisses': { mechanics: manual('wisdom', 22) },
    'mantel-des-zauberwiderstands': { mechanics: SPELL_RESISTANCE },
    'medaillon-der-gedanken': { mechanics: THOUGHTS_MEDALLION },
  },
  srd521: {
    'nimmervoller-beutel': { container: weightlessContainer(2.5, 250) },
    kristallkugel: { mechanics: CRYSTAL_BALL_2024 },
    'kristallkugel-der-telepathie': { mechanics: CRYSTAL_BALL_TELEPATHY },
    'kristallkugel-des-gedankenlesens': { mechanics: CRYSTAL_BALL_MIND_READING },
    'kristallkugel-des-wahren-blicks': { mechanics: CRYSTAL_BALL_2024 },
    'kugel-der-drachen': {
      mechanics: dragonOrb(withCasting(spellFor('Wunden heilen', { charges: 4 }), { level: 9 })),
    },
    'leitfaden-der-fuehrungskraft-und-der-einflussnahme': { mechanics: manual('charisma', 30) },
    'leitfaden-des-klaren-denkens': { mechanics: manual('intelligence', 30) },
    'leitfaden-des-verstaendnisses': { mechanics: manual('wisdom', 30) },
    'mantel-der-zauberresistenz': { mechanics: SPELL_RESISTANCE },
    'medaillon-der-gedanken': { charges: rechargingCharges(5, '1W4'), mechanics: THOUGHTS_MEDALLION },
    'perle-der-ernaehrung': { mechanics: consumable('Essen') },
  },
};
