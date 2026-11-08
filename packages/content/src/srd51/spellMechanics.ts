import { BLESS, CURE_WOUNDS, type CuratedSpellMechanics, findFamiliar } from '../spells/spellMechanics';

export const SRD51_SPELL_MECHANICS: CuratedSpellMechanics = {
  Segnen: BLESS,
  'Wunden heilen': CURE_WOUNDS,
  'Vertrauten finden': findFamiliar([
    'Eidechse',
    'Eule',
    'Falke',
    'Fledermaus',
    'Frosch',
    'Giftschlange',
    'Katze',
    'Krabbe',
    'Oktopus',
    'Quipper',
    'Rabe',
    'Ratte',
    'Seepferdchen',
    'Spinne',
    'Wiesel',
  ]),
};
