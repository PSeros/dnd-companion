import { byModifier, entry, onSheet, resistance, sense } from '../features/featureMechanics';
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
export const SRD521_FEATURE_OPTIONS: readonly ParsedFeature[] = [
  {
    ...OPTION,
    kind: 'classFeature',
    origin: 'Urtümliche Ordnung',
    name: 'Magier',
    characterClass: 'druid',
    level: 1,
    description:
      '**Magier:** Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Druiden. Außerdem gibt dir deine mystische Verbindung mit der Natur einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Naturkunde). Dieser Bonus entspricht deinem Weisheitsmodifikator (mindestens +1).',
    effects: [
      onSheet(
        { kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'arcana' }, amount: 0 },
        { scale: byModifier('wisdom') },
      ),
      onSheet(
        { kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'nature' }, amount: 0 },
        { scale: byModifier('wisdom') },
      ),
    ],
  },
  {
    ...OPTION,
    kind: 'classFeature',
    origin: 'Urtümliche Ordnung',
    name: 'Wächter',
    characterClass: 'druid',
    level: 1,
    description:
      '**Wächter:** Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit mittelschwerer Rüstung.',
  },
  {
    ...OPTION,
    kind: 'classFeature',
    origin: 'Elementare Wut',
    name: 'Verstärkte Zaubertricks',
    characterClass: 'druid',
    level: 7,
    description:
      '**Verstärkte Zaubertricks:** Füge dem Schaden, den du mit Druidenzaubertricks bewirkst, deinen Weisheitsmodifikator hinzu.',
  },
  {
    ...OPTION,
    kind: 'classFeature',
    origin: 'Elementare Wut',
    name: 'Urschlag',
    characterClass: 'druid',
    level: 7,
    description:
      '**Urschlag:** Einmal in jedem deiner Züge kannst du, wenn du eine Kreatur mit einem Angriffswurf triffst, den du mit einer Waffe oder in Tiergestalt mit dem Angriff des Tieres ausführst, dem Ziel zusätzlich 1W8 Blitz-, Feuer-, Kälte- oder Schallschaden (nach deiner Wahl) zufügen.',
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zirkelzauber des Landes',
    name: 'Gemäßigtes Land',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Nebelschritt', 'Schlaf', 'Schockgriff'] },
          { minLevel: 5, names: ['Blitz'] },
          { minLevel: 7, names: ['Bewegungsfreiheit'] },
          { minLevel: 9, names: ['Baumwandeln'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zirkelzauber des Landes',
    name: 'Polares Land',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Kältestrahl', 'Nebelwolke', 'Person festhalten'] },
          { minLevel: 5, names: ['Schneesturm'] },
          { minLevel: 7, names: ['Eissturm'] },
          { minLevel: 9, names: ['Kältekegel'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zirkelzauber des Landes',
    name: 'Trockenes Land',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Brennende Hände', 'Feuerpfeil', 'Verschwimmen'] },
          { minLevel: 5, names: ['Feuerball'] },
          { minLevel: 7, names: ['Dürre'] },
          { minLevel: 9, names: ['Steinwand'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Zirkelzauber des Landes',
    name: 'Tropisches Land',
    characterClass: 'druid',
    level: 3,
    description: '',
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Säurespritzer', 'Strahl der Übelkeit'] },
          { minLevel: 5, names: ['Stinkende Wolke'] },
          { minLevel: 7, names: ['Verwandlung'] },
          { minLevel: 9, names: ['Insektenplage'] },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Elementare Affinität',
    name: 'Blitz',
    characterClass: 'sorcerer',
    level: 6,
    description: 'Resistenz gegen Blitz',
    effects: [onSheet(resistance('lightning'))],
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Elementare Affinität',
    name: 'Feuer',
    characterClass: 'sorcerer',
    level: 6,
    description: 'Resistenz gegen Feuer',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Elementare Affinität',
    name: 'Gift',
    characterClass: 'sorcerer',
    level: 6,
    description: 'Resistenz gegen Gift',
    effects: [onSheet(resistance('poison'))],
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Elementare Affinität',
    name: 'Kälte',
    characterClass: 'sorcerer',
    level: 6,
    description: 'Resistenz gegen Kälte',
    effects: [onSheet(resistance('cold'))],
  },
  {
    ...OPTION,
    kind: 'subclassFeature',
    origin: 'Elementare Affinität',
    name: 'Säure',
    characterClass: 'sorcerer',
    level: 6,
    description: 'Resistenz gegen Säure',
    effects: [onSheet(resistance('acid'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Blau',
    species: 'Drachenblütiger',
    description: 'Blau: Blitz',
    effects: [onSheet(resistance('lightning'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Bronze',
    species: 'Drachenblütiger',
    description: 'Bronze: Blitz',
    effects: [onSheet(resistance('lightning'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Gold',
    species: 'Drachenblütiger',
    description: 'Gold: Feuer',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Grün',
    species: 'Drachenblütiger',
    description: 'Grün: Gift',
    effects: [onSheet(resistance('poison'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Kupfer',
    species: 'Drachenblütiger',
    description: 'Kupfer: Säure',
    effects: [onSheet(resistance('acid'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Messing',
    species: 'Drachenblütiger',
    description: 'Messing: Feuer',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Rot',
    species: 'Drachenblütiger',
    description: 'Rot: Feuer',
    effects: [onSheet(resistance('fire'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Schwarz',
    species: 'Drachenblütiger',
    description: 'Schwarz: Säure',
    effects: [onSheet(resistance('acid'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Silber',
    species: 'Drachenblütiger',
    description: 'Silber: Kälte',
    effects: [onSheet(resistance('cold'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Drakonische Abstammung',
    name: 'Weiß',
    species: 'Drachenblütiger',
    description: 'Weiß: Kälte',
    effects: [onSheet(resistance('cold'))],
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Elfische Abstammung',
    name: 'Drow',
    species: 'Elf',
    description:
      'Die Reichweite deiner Dunkelsicht ist auf 36 Meter erhöht. Außerdem kennst du den Zaubertrick Tanzende Lichter. 3. Stufe: Feenfeuer. 5. Stufe: Dunkelheit.',
    effects: [onSheet(sense('darkvision', 36))],
    ...entry({
      grants: {
        spells: [
          { name: 'Tanzende Lichter', uses: 'atWill', recharge: 'longRest' },
          { name: 'Feenfeuer', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Dunkelheit', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Elfische Abstammung',
    name: 'Hochelf',
    species: 'Elf',
    description:
      'Du kennst den Zaubertrick Taschenspielerei. Wann immer du eine lange Rast beendest, kannst du diesen Zaubertrick durch einen anderen Zaubertrick von der Zauberliste des Magiers ersetzen. 3. Stufe: Magie entdecken. 5. Stufe: Nebelschritt.',
    ...entry({
      grants: {
        spells: [
          { name: 'Taschenspielerei', uses: 'atWill', recharge: 'longRest' },
          { name: 'Magie entdecken', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Nebelschritt', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Elfische Abstammung',
    name: 'Waldelf',
    species: 'Elf',
    description:
      'Deine Bewegungsrate ist auf zehn Meter erhöht. Außerdem kennst du den Zaubertrick Druidenkunst. 3. Stufe: Lange Schritte. 5. Stufe: Spurloses Gehen.',
    effects: [onSheet({ kind: 'stat', stat: 'speed', operation: 'atLeast', value: 10 })],
    ...entry({
      grants: {
        spells: [
          { name: 'Druidenkunst', uses: 'atWill', recharge: 'longRest' },
          { name: 'Lange Schritte', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Spurloses Gehen', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Unholdisches Erbe',
    name: 'Abyssisch',
    species: 'Tiefling',
    description:
      'Du bist gegen Giftschaden resistent. Außerdem kennst du den Zaubertrick Gift versprühen. 3. Stufe: Strahl der Übelkeit. 5. Stufe: Person festhalten.',
    effects: [onSheet(resistance('poison'))],
    ...entry({
      grants: {
        spells: [
          { name: 'Gift versprühen', uses: 'atWill', recharge: 'longRest' },
          { name: 'Strahl der Übelkeit', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Person festhalten', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Unholdisches Erbe',
    name: 'Chthonisch',
    species: 'Tiefling',
    description:
      'Du bist gegen nekrotischen Schaden resistent. Außerdem kennst du den Zaubertrick Kalte Hand. 3. Stufe: Falsches Leben. 5. Stufe: Schwächestrahl.',
    effects: [onSheet(resistance('necrotic'))],
    ...entry({
      grants: {
        spells: [
          { name: 'Kalte Hand', uses: 'atWill', recharge: 'longRest' },
          { name: 'Falsches Leben', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Schwächestrahl', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'speciesTrait',
    origin: 'Unholdisches Erbe',
    name: 'Infernalisch',
    species: 'Tiefling',
    description:
      'Du bist gegen Feuerschaden resistent. Außerdem kennst du den Zaubertrick Feuerpfeil. 3. Stufe: Höllischer Tadel. 5. Stufe: Dunkelheit.',
    effects: [onSheet(resistance('fire'))],
    ...entry({
      grants: {
        spells: [
          { name: 'Feuerpfeil', uses: 'atWill', recharge: 'longRest' },
          { name: 'Höllischer Tadel', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Dunkelheit', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
  {
    ...OPTION,
    kind: 'classFeature',
    origin: 'Göttliche Ordnung',
    name: 'Beschützer',
    characterClass: 'cleric',
    level: 1,
    description:
      'Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit schwerer Rüstung.',
  },
  {
    ...OPTION,
    kind: 'classFeature',
    origin: 'Göttliche Ordnung',
    name: 'Thaumaturg',
    characterClass: 'cleric',
    level: 1,
    description:
      'Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Klerikers.\n\nAußerdem gibt dir deine mystische Verbindung mit dem Göttlichen einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Religion). Dieser Bonus entspricht deinem Weisheitsmodifikator (mindestens +1).',
    effects: [
      onSheet(
        { kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'arcana' }, amount: 0 },
        { scale: byModifier('wisdom') },
      ),
      onSheet(
        { kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'religion' }, amount: 0 },
        { scale: byModifier('wisdom') },
      ),
    ],
  },
];
