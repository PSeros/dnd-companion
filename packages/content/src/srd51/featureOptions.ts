import { advantage, entry, onSheet, resistance } from '../features/featureMechanics';
import type { ParsedFeature } from '../features/parsedFeature';

const OPTION = {
  characterClass: null,
  species: null,
  level: null,
  featCategory: null,
  prerequisite: null,
  choice: null,
  effects: [],
  uses: null,
} as const;

/**
 * Optionen, die der PDF-Text nur als Tabelle oder Aufzählung im Merkmal nennt (Drakonische Abstammung, Zauber des
 * Zirkels): Als eigene Einträge lassen sie sich wählen, und ihre Wirkung rechnet mit.
 */
export const SRD51_FEATURE_OPTIONS: readonly ParsedFeature[] = [
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Arktis',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Dornenwuchs', 'Person festhalten'] },
          { minLevel: 5, names: ['Schneesturm', 'Verlangsamen'] },
          { minLevel: 7, names: ['Bewegungsfreiheit', 'Eissturm'] },
          { minLevel: 9, names: ['Einswerden mit der Natur', 'Kältekegel'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Gebirge',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Dornenwuchs', 'Spinnenklettern'] },
          { minLevel: 5, names: ['Blitz', 'Mit Stein verschmelzen'] },
          { minLevel: 7, names: ['Stein formen', 'Steinhaut'] },
          { minLevel: 9, names: ['Steinwand', 'Wände passieren'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Grasland',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Spurloses Gehen', 'Unsichtbarkeit'] },
          { minLevel: 5, names: ['Hast', 'Tageslicht'] },
          { minLevel: 7, names: ['Bewegungsfreiheit', 'Weissagung'] },
          { minLevel: 9, names: ['Insektenplage', 'Traum'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Küste',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Nebelschritt', 'Spiegelbilder'] },
          { minLevel: 5, names: ['Auf Wasser gehen', 'Wasser atmen'] },
          { minLevel: 7, names: ['Bewegungsfreiheit', 'Wasser kontrollieren'] },
          { minLevel: 9, names: ['Ausspähung', 'Elementar beschwören'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Sumpf',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Dunkelheit', 'Säurepfeil'] },
          { minLevel: 5, names: ['Auf Wasser gehen', 'Stinkende Wolke'] },
          { minLevel: 7, names: ['Bewegungsfreiheit', 'Kreatur aufspüren'] },
          { minLevel: 9, names: ['Ausspähung', 'Insektenplage'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Wald',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Rindenhaut', 'Spinnenklettern'] },
          { minLevel: 5, names: ['Blitze herbeirufen', 'Pflanzenwachstum'] },
          { minLevel: 7, names: ['Bewegungsfreiheit', 'Weissagung'] },
          { minLevel: 9, names: ['Einswerden mit der Natur', 'Hölzerner Weg'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zauber des Zirkels',
    name: 'Wüste',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Stille', 'Verschwimmen'] },
          { minLevel: 5, names: ['Nahrung und Wasser erschaffen', 'Schutz vor Energie'] },
          { minLevel: 7, names: ['Plage', 'Scheingelände'] },
          { minLevel: 9, names: ['Insektenplage', 'Steinwand'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Defensive Taktiken',
    name: 'Der Horde entkommen',
    characterClass: 'ranger',
    level: 7,
    description: 'Gelegenheitsangriffe gegen dich sind im Nachteil.',
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Defensive Taktiken',
    name: 'Eiserner Wille',
    characterClass: 'ranger',
    level: 7,
    description: 'Du bist bei Rettungswürfen gegen Verängstigt im Vorteil.',
    effects: [onSheet(advantage({ test: 'savingThrow', against: 'frightened' }))],
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Defensive Taktiken',
    name: 'Verteidigung gegen Mehrfachangriffe',
    characterClass: 'ranger',
    level: 7,
    description:
      'Wenn dich eine Kreatur mit einem Angriff trifft, erhältst du für den Rest des Zuges einen Bonus von +4 auf deine RK gegen alle nachfolgenden Angriffe dieser Kreatur.',
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Schwarz',
    species: 'Drachenblütiger',
    description: 'Schwarzer Drache: Schadensart Säure; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('acid'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Blau',
    species: 'Drachenblütiger',
    description: 'Blauer Drache: Schadensart Blitz; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('lightning'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Messing',
    species: 'Drachenblütiger',
    description: 'Messinger Drache: Schadensart Feuer; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Bronze',
    species: 'Drachenblütiger',
    description: 'Bronzeer Drache: Schadensart Blitz; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('lightning'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Kupfer',
    species: 'Drachenblütiger',
    description: 'Kupferer Drache: Schadensart Säure; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('acid'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Gold',
    species: 'Drachenblütiger',
    description: 'Golder Drache: Schadensart Feuer; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Grün',
    species: 'Drachenblütiger',
    description: 'Grüner Drache: Schadensart Gift; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('poison'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Rot',
    species: 'Drachenblütiger',
    description: 'Roter Drache: Schadensart Feuer; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Silber',
    species: 'Drachenblütiger',
    description: 'Silberer Drache: Schadensart Kälte; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('cold'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Weiß',
    species: 'Drachenblütiger',
    description: 'Weißer Drache: Schadensart Kälte; Odemwaffe und Schadensresistenz richten sich nach dieser Art.',
    effects: [onSheet(resistance('cold'))],
  },
];
