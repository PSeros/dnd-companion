import type { ConditionRule, Feature, Spell } from '@dnd/domain';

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
    description: 'Beschreibung.',
    ...overrides,
  };
}
