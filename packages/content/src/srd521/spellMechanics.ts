import { BLESS, CURE_WOUNDS, type CuratedSpellMechanics, findFamiliar } from '../spells/spellMechanics';

export const SRD521_SPELL_MECHANICS: CuratedSpellMechanics = {
  Segnen: BLESS,
  'Wunden heilen': CURE_WOUNDS,
  'Vertrauten finden': findFamiliar([
    'Eidechse',
    'Eule',
    'Falke',
    'Fledermaus',
    'Frosch',
    'Katze',
    'Oktopus',
    'Rabe',
    'Ratte',
    'Spinne',
    'Wiesel',
  ]),
};
