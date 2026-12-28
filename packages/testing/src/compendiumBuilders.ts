import {
  type Background,
  type ClassDescription,
  type ConditionRule,
  contentId,
  type Feature,
  type FeatureData,
  type HomebrewContent,
  type HomebrewCreature,
  type Item,
  type Monster,
  type MonsterData,
  NO_ENTRY_MECHANICS,
  NO_ITEM_MECHANICS,
  type Species,
  type Spell,
} from '@dnd/domain';

export function aSpell(overrides: Partial<Spell> & Pick<Spell, 'name'>): Spell {
  const slug = overrides.slug ?? overrides.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    level: 1,
    school: 'evocation',
    ritual: false,
    concentration: false,
    castingTime: '1 Aktion',
    range: '18 m',
    components: { verbal: true, somatic: true, material: null },
    duration: 'Unmittelbar',
    classes: ['wizard'],
    description: 'Beschreibung.',
    higherLevels: null,
    mechanics: NO_ENTRY_MECHANICS,
    ...overrides,
  };
}

export function aCondition(overrides: Partial<ConditionRule> & Pick<ConditionRule, 'name' | 'key'>): ConditionRule {
  const slug = overrides.slug ?? overrides.name.toLowerCase();
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    description: 'Regeltext.',
    ...overrides,
  };
}

export function aFeature(overrides: Partial<Feature> & Pick<Feature, 'name'>): Feature {
  const slug = overrides.slug ?? overrides.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    kind: 'classFeature',
    origin: 'Barbar',
    characterClass: 'barbarian',
    species: null,
    level: 1,
    featCategory: null,
    prerequisite: null,
    abilityIncrease: [],
    choice: null,
    effects: [],
    uses: null,
    mechanics: NO_ENTRY_MECHANICS,
    description: 'Beschreibung.',
    ...overrides,
  };
}

export function aClass(
  overrides: Partial<ClassDescription> & Pick<ClassDescription, 'name' | 'key'>,
): ClassDescription {
  const slug = overrides.slug ?? overrides.name.toLowerCase();
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    hitDie: 8,
    primaryAbilities: [],
    savingThrows: [],
    skillChoice: { count: 2, options: [] },
    armorTraining: null,
    weaponProficiencies: 'Einfache Waffen',
    toolProficiencies: null,
    startingEquipment: 'Ausrüstung.',
    spellcasting: null,
    spellPreparation: null,
    resources: [],
    subclassLevel: 3,
    featLevels: [],
    table: { columns: [], rows: [] },
    ...overrides,
  };
}

export function aSpecies(overrides: Partial<Species> & Pick<Species, 'name'>): Species {
  const slug = overrides.slug ?? overrides.name.toLowerCase();
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    parent: null,
    sizes: ['medium'],
    speed: 9,
    abilityScoreIncrease: null,
    description: 'Beschreibung.',
    ...overrides,
  };
}

export function aBackground(overrides: Partial<Background> & Pick<Background, 'name'>): Background {
  const slug = overrides.slug ?? overrides.name.toLowerCase();
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    skillProficiencies: [],
    toolProficiencies: null,
    languages: null,
    equipment: 'Ausrüstung.',
    abilityScores: [],
    feat: null,
    description: 'Beschreibung.',
    ...overrides,
  };
}

export function anItem(overrides: Partial<Item> & Pick<Item, 'name'>): Item {
  const slug = overrides.slug ?? overrides.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    category: 'gear',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: 1,
    bundle: 1,
    weapon: null,
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: 'Beschreibung.',
    ...overrides,
  };
}

/** Ein Wolf (SRD 5.1) als Grundlage; der Rest kommt aus den Überschreibungen. */
const WOLF_VALUES: Omit<MonsterData, 'name'> = {
  typeText: 'Mittelgroßes Tier',
  sizes: ['medium'],
  type: 'beast',
  tags: [],
  swarmOf: null,
  alignment: 'gesinnungslos',
  armorClass: 12,
  armorClassNote: null,
  hitPoints: 11,
  hitDice: '2W8+2',
  speeds: { walk: 12 },
  hover: false,
  speedText: '12 m',
  abilities: { strength: 12, dexterity: 15, constitution: 12, intelligence: 3, wisdom: 12, charisma: 6 },
  savingThrows: { strength: 1, dexterity: 2, constitution: 1, intelligence: -4, wisdom: 1, charisma: -2 },
  skills: [],
  initiative: 2,
  vulnerabilities: null,
  resistances: null,
  immunities: null,
  conditionImmunities: null,
  senses: null,
  passivePerception: 13,
  languages: null,
  gear: null,
  challengeRating: 0.25,
  experience: 50,
  lairExperience: null,
  proficiencyBonus: 2,
  traits: [],
  actions: [],
  bonusActions: [],
  reactions: [],
  legendaryActionsIntro: null,
  legendaryActions: [],
  description: '',
};

export function aMonster(overrides: Partial<Monster> & Pick<Monster, 'name'>): Monster {
  const slug = overrides.slug ?? overrides.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: contentId(overrides.edition ?? '2014', slug),
    slug,
    source: 'srd51',
    edition: '2014',
    ...WOLF_VALUES,
    ...overrides,
  };
}

/** Ein eigenes Talent „Eiserne Haut“, das die RK um 1 hebt; `changes` überschreibt Felder der Fähigkeit. */
export function anIronSkinFeat(changes: Partial<FeatureData> = {}): HomebrewContent {
  return {
    kind: 'feature',
    feature: {
      name: 'Eiserne Haut',
      kind: 'feat',
      origin: '',
      characterClass: null,
      level: null,
      featCategory: null,
      prerequisite: null,
      description: 'Hart wie Eisen.',
      effects: [
        {
          target: 'sheet',
          change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
          when: null,
          per: null,
        },
      ],
      ...changes,
    },
  };
}

/** Inhalt einer Homebrew-Kreatur: ein „Moorschreiter“ mit den Werten eines Wolfs, öffentlich und ungebunden */
export function aHomebrewCreature(
  changes: Partial<HomebrewCreature> = {},
  monster: Partial<MonsterData> = {},
): HomebrewContent {
  return {
    kind: 'creature',
    creature: {
      monster: { ...WOLF_VALUES, name: 'Moorschreiter', ...monster },
      visibility: 'public',
      bindings: [],
      ...changes,
    },
  };
}
