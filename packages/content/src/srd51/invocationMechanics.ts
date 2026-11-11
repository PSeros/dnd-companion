import { type CuratedMechanics, entry, onSheet, sense } from '../features/featureMechanics';

/** Mechanik der Schauerlichen Anrufungen (SRD 5.1): meist gewährte Zauber, beliebig oft */
export const SRD51_INVOCATION_MECHANICS: CuratedMechanics = {
  'Schauerliche Anrufung|Außerweltlicher Sprung': {
    ...entry({ grants: { spells: [{ name: 'Springen', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Aufsteigender Schritt': {
    ...entry({ grants: { spells: [{ name: 'Schweben', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Dieb der fünf Schicksale': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Verderben'] }] } }),
  },
  'Schauerliche Anrufung|Fleischbildhauer': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Verwandlung'] }] } }),
  },
  'Schauerliche Anrufung|Fürchterliches Wort': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Verwirrung'] }] } }),
  },
  'Schauerliche Anrufung|Grabesflüstern': {
    ...entry({ grants: { spells: [{ name: 'Mit Toten sprechen', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Ketten von Carceri': {
    ...entry({ grants: { spells: [{ name: 'Monster festhalten', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Maske der vielen Gesichter': {
    ...entry({ grants: { spells: [{ name: 'Selbstverkleidung', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Meister der myriaden Formen': {
    ...entry({ grants: { spells: [{ name: 'Gestalt verändern', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Mit den Schatten verschmelzen': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null },
          changes: [],
          condition: 'invisible',
        },
      ],
    }),
  },
  'Schauerliche Anrufung|Neblige Visionen': {
    ...entry({ grants: { spells: [{ name: 'Lautloses Trugbild', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Schattenrüstung': {
    ...entry({ grants: { spells: [{ name: 'Magierrüstung', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Teufelssicht': { effects: [onSheet(sense('darkvision', 36))] },
  'Schauerliche Anrufung|Tiersprache': {
    ...entry({ grants: { spells: [{ name: 'Mit Tieren sprechen', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Unheimliche Sicht': {
    ...entry({ grants: { spells: [{ name: 'Magie entdecken', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Unholde Vitalität': {
    ...entry({ grants: { spells: [{ name: 'Falsches Leben', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Untergebene des Chaos': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Elementar beschwören'] }] } }),
  },
  'Schauerliche Anrufung|Verführerischer Einfluss': { ...entry({ grants: { skills: ['deception', 'persuasion'] } }) },
  'Schauerliche Anrufung|Verhexendes Flüstern': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Zwang'] }] } }),
  },
  'Schauerliche Anrufung|Versumpfen lassen': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Verlangsamen'] }] } }),
  },
  'Schauerliche Anrufung|Visionen von fernen Reichen': {
    ...entry({ grants: { spells: [{ name: 'Arkanes Auge', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Zeichen des schlechten Omens': {
    ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Fluch'] }] } }),
  },
};
