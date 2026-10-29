/** Geprüfte Paketeinträge samt Beschreibung werden zu Kompendium-Einträgen mit Quelle und Regelversion des Pakets. */
import {
  type Background,
  type ContentPack,
  contentId,
  type Edition,
  type Feature,
  featureSlug,
  parseSpellComponents,
  slugify,
  type Species,
  type Spell,
} from '@dnd/domain';
import type { BackgroundPackEntry, FeaturePackEntry, SpeciesPackEntry, SpellPackEntry } from './contentPackSchema';

export function toSpell(entry: SpellPackEntry, description: string, pack: ContentPack): Spell {
  return {
    ...identity(entry.name, pack),
    level: entry.level,
    school: entry.school,
    ritual: entry.ritual,
    concentration: entry.concentration ?? /^konzentration/i.test(entry.duration),
    castingTime: entry.castingTime,
    range: entry.range,
    components: parseSpellComponents(entry.components),
    duration: entry.duration,
    classes: entry.classes,
    description,
    higherLevels: entry.higherLevels?.trim() ?? null,
  };
}

export function toFeature(entry: FeaturePackEntry, description: string, pack: ContentPack): Feature {
  const fields = featureFields(entry, pack.edition);
  const slug = featureSlug(fields);
  return { id: contentId(pack.source, slug), slug, source: pack.source, edition: pack.edition, ...fields, description };
}

type FeatureFields = Omit<Feature, 'id' | 'slug' | 'source' | 'edition' | 'description'>;
type OwnerFields = Omit<FeatureFields, 'kind' | 'name'>;
type EntryOf<T extends FeaturePackEntry['type']> = Extract<FeaturePackEntry, { type: T }>;

const NO_OWNER = { characterClass: null, species: null, level: null, featCategory: null, prerequisite: null } as const;

function featureFields(entry: FeaturePackEntry, edition: Edition): FeatureFields {
  return { kind: entry.type, name: entry.name, ...ownerFields(entry, edition) };
}

function ownerFields(entry: FeaturePackEntry, edition: Edition): OwnerFields {
  if (entry.type === 'speciesTrait') {
    return speciesTraitFields(entry);
  }
  if (entry.type === 'feat') {
    return featFields(entry, edition);
  }
  if (entry.type === 'backgroundFeature') {
    return { ...NO_OWNER, origin: entry.origin };
  }
  return classFeatureFields(entry);
}

function classFeatureFields(entry: EntryOf<'classFeature' | 'subclassFeature'>): OwnerFields {
  return {
    ...NO_OWNER,
    origin: entry.origin,
    characterClass: entry.class,
    level: entry.level ?? null,
    prerequisite: entry.prerequisite ?? null,
  };
}

function speciesTraitFields(entry: EntryOf<'speciesTrait'>): OwnerFields {
  return {
    ...NO_OWNER,
    origin: entry.origin,
    species: entry.species ?? entry.origin,
    prerequisite: entry.prerequisite ?? null,
  };
}

/** 2014 gibt es nur allgemeine Talente – dort darf die Kategorie fehlen. */
function featFields(entry: EntryOf<'feat'>, edition: Edition): OwnerFields {
  return {
    ...NO_OWNER,
    origin: '',
    featCategory: entry.category ?? (edition === '2014' ? 'general' : null),
    prerequisite: entry.prerequisite ?? null,
  };
}

export function toSpecies(entry: SpeciesPackEntry, description: string, pack: ContentPack): Species {
  const increase = entry.abilityScoreIncrease !== undefined || entry.abilityScoreChoice !== undefined;
  return {
    ...identity(entry.name, pack),
    parent: entry.parent ?? null,
    sizes: entry.sizes ?? [],
    speed: entry.speed ?? null,
    abilityScoreIncrease: increase
      ? { fixed: entry.abilityScoreIncrease ?? {}, choice: entry.abilityScoreChoice ?? null }
      : null,
    description,
  };
}

export function toBackground(entry: BackgroundPackEntry, description: string, pack: ContentPack): Background {
  return {
    ...identity(entry.name, pack),
    skillProficiencies: entry.skills,
    toolProficiencies: entry.tools ?? null,
    languages: entry.languages ?? null,
    equipment: entry.equipment,
    abilityScores: entry.abilityScores,
    feat: entry.feat ?? null,
    description,
  };
}

function identity(name: string, pack: ContentPack) {
  const slug = slugify(name);
  return { id: contentId(pack.source, slug), slug, source: pack.source, edition: pack.edition, name };
}
