import {
  advantage,
  type CuratedMechanics,
  entry,
  featChoice,
  onSheet,
  sense,
  uses,
} from '../features/featureMechanics';

/** Mechanik der Schauerlichen Anrufungen (SRD 5.2.1): meist gewährte Zauber, beliebig oft */
export const SRD521_INVOCATION_MECHANICS: CuratedMechanics = {
  'Schauerliche Anrufung|Aufsteigender Schritt': {
    ...entry({ grants: { spells: [{ name: 'Schweben', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Außerweltlicher Sprung': {
    ...entry({ grants: { spells: [{ name: 'Sprung', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Gabe der Beschützer': { ...uses(1, 'longRest') },
  'Schauerliche Anrufung|Gabe der Tiefen': {
    effects: [onSheet({ kind: 'movement', mode: 'swim', value: 'walking' })],
    ...entry({ grants: { spells: [{ name: 'Wasser atmen', uses: 1, recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Grabesflüstern': {
    ...entry({ grants: { spells: [{ name: 'Mit Toten sprechen', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Hexensicht': { effects: [onSheet(sense('truesight', 9))] },
  'Schauerliche Anrufung|Lektionen der Ältesten': { ...featChoice('origin') },
  'Schauerliche Anrufung|Maske der vielen Gesichter': {
    ...entry({ grants: { spells: [{ name: 'Selbstverkleidung', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Meister der myriaden Formen': {
    ...entry({ grants: { spells: [{ name: 'Gestalt verändern', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Mit den Schatten verschmelzen': {
    ...entry({ grants: { spells: [{ name: 'Unsichtbarkeit', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Neblige Visionen': {
    ...entry({ grants: { spells: [{ name: 'Lautloses Trugbild', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Pakt der Kette': {
    ...entry({ grants: { spells: [{ name: 'Vertrauten finden', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Schattenrüstung': {
    ...entry({ grants: { spells: [{ name: 'Magierrüstung', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Schauerlicher Verstand': {
    effects: [onSheet(advantage({ test: 'savingThrow', ability: 'constitution', against: 'concentration' }))],
  },
  'Schauerliche Anrufung|Teufelssicht': { effects: [onSheet(sense('darkvision', 36))] },
  'Schauerliche Anrufung|Unholdische Vitalität': {
    ...entry({ grants: { spells: [{ name: 'Falsches Leben', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Schauerliche Anrufung|Visionen von fernen Gefilden': {
    ...entry({ grants: { spells: [{ name: 'Arkanes Auge', uses: 'atWill', recharge: 'longRest' }] } }),
  },
};
