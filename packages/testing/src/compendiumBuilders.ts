import type { Background, ClassDescription, ConditionRule, Feature, Item, Species, Spell } from '@dnd/domain';

export function aSpell(overrides: Partial<Spell> & Pick<Spell, 'name'>): Spell {
  const slug = overrides.slug ?? overrides.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: `srd51:${slug}`,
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
    ...overrides,
  };
}

export function aCondition(overrides: Partial<ConditionRule> & Pick<ConditionRule, 'name' | 'key'>): ConditionRule {
  const slug = overrides.slug ?? overrides.name.toLowerCase();
  return { id: `srd51:${slug}`, slug, source: 'srd51', edition: '2014', description: 'Regeltext.', ...overrides };
}

export function aFeature(overrides: Partial<Feature> & Pick<Feature, 'name'>): Feature {
  const slug = overrides.slug ?? overrides.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: `srd51:${slug}`,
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
    choice: null,
    effects: [],
    uses: null,
    description: 'Beschreibung.',
    ...overrides,
  };
}

export function aClass(
  overrides: Partial<ClassDescription> & Pick<ClassDescription, 'name' | 'key'>,
): ClassDescription {
  const slug = overrides.slug ?? overrides.name.toLowerCase();
  return {
    id: `srd51:${slug}`,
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
    id: `srd51:${slug}`,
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
    id: `srd51:${slug}`,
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
    id: `${overrides.source ?? 'srd51'}:${slug}`,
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
    changes: [],
    description: 'Beschreibung.',
    ...overrides,
  };
}
