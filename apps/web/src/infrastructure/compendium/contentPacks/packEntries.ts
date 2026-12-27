/** Geprüfte Paketeinträge samt Beschreibung werden zu Kompendium-Einträgen mit Quelle und Regelversion des Pakets. */
import {
  type Background,
  type ContentPack,
  contentId,
  type Edition,
  type Feature,
  featureSlug,
  type Item,
  type Monster,
  NO_ENTRY_MECHANICS,
  parseSpellComponents,
  slugify,
  type Species,
  type Spell,
} from '@dnd/domain';
import { parseCost, parseDamageParts, parseWeaponProperties } from '@dnd/content/equipment';
import { parseStatBlock } from '@dnd/content/monsters';
import type {
  BackgroundPackEntry,
  FeaturePackEntry,
  ItemPackEntry,
  MonsterPackEntry,
  SpeciesPackEntry,
  SpellPackEntry,
} from './contentPackSchema';
import { chargesOf, itemMechanicsOf } from './packItemMechanics';
import { entryMechanicsOf, mechanicsOf } from './packMechanics';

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
    mechanics: entryMechanicsOf(entry),
  };
}

export function toFeature(entry: FeaturePackEntry, description: string, pack: ContentPack): Feature {
  const fields = featureFields(entry, pack.edition);
  const slug = featureSlug(fields);
  return {
    id: contentId(pack.edition, slug),
    slug,
    source: pack.source,
    edition: pack.edition,
    ...fields,
    description,
  };
}

type FeatureFields = Omit<Feature, 'id' | 'slug' | 'source' | 'edition' | 'description'>;
type OwnerFields = Omit<FeatureFields, 'kind' | 'name'>;
type EntryOf<T extends FeaturePackEntry['type']> = Extract<FeaturePackEntry, { type: T }>;

const NO_OWNER = {
  characterClass: null,
  species: null,
  level: null,
  featCategory: null,
  prerequisite: null,
  abilityIncrease: [],
  choice: null,
  effects: [],
  uses: null,
  mechanics: NO_ENTRY_MECHANICS,
} as const;

function featureFields(entry: FeaturePackEntry, edition: Edition): FeatureFields {
  const mechanics = entry.type === 'backgroundFeature' ? {} : mechanicsOf(entry);
  return { kind: entry.type, name: entry.name, ...ownerFields(entry, edition), ...mechanics };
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
    level: entry.level ?? null,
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
    abilityIncrease: entry.abilityIncrease ?? [],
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

/** `base` steht vorerst in `variant`; der Katalog übernimmt daraus die Werte der genannten Waffe oder Rüstung. */
export function toItem(entry: ItemPackEntry, description: string, pack: ContentPack): Item {
  return {
    ...identity(entry.name, pack),
    category: entry.category,
    rarity: entry.rarity ?? null,
    variant: entry.base ?? null,
    attunement: entry.attunement,
    attunementRequirement: entry.attunementRequirement ?? null,
    cost: entry.cost === undefined ? null : parseCost(entry.cost),
    weight: entry.weight ?? null,
    bundle: entry.bundle,
    ...statsOf(entry),
    contents: [],
    charges: entry.charges === undefined ? null : chargesOf(entry.charges),
    mechanics: itemMechanicsOf(entry),
    description,
  };
}

/** Wirft, wenn im Wertekasten eine Pflichtangabe fehlt. */
export function toMonster(entry: MonsterPackEntry, statBlock: string, pack: ContentPack): Monster {
  const { name, scaling } = entry;
  return {
    ...identity(name, pack),
    ...parseStatBlock({ name, lines: statBlock.split('\n') }),
    ...(scaling === undefined
      ? {}
      : {
          scaling: {
            characterClass: scaling.class,
            hitPoints: scaling.hitPoints,
            hitPointsPerLevel: scaling.hitPointsPerLevel,
          },
        }),
  };
}

function statsOf(entry: ItemPackEntry): Pick<Item, 'weapon' | 'armor' | 'bonus' | 'container'> {
  const { armor, container } = entry;
  return {
    weapon: entry.weapon === undefined ? null : weaponOf(entry.weapon),
    armor: armor === undefined ? null : { ...armor, strength: armor.strength ?? null },
    bonus: entry.bonus ?? null,
    container:
      container === undefined ? null : { capacity: container.capacity ?? null, weightless: container.weightless },
  };
}

function weaponOf(weapon: NonNullable<ItemPackEntry['weapon']>): Item['weapon'] {
  return {
    category: weapon.category,
    kind: weapon.kind,
    // Das Schema hat den Schaden schon geprüft.
    ...(parseDamageParts(weapon.damage) ?? { damage: null, extraDamage: [] }),
    ability: weapon.ability ?? null,
    ...parseWeaponProperties(weapon.properties),
    propertiesText: weapon.properties,
    mastery: weapon.mastery ?? null,
  };
}

function identity(name: string, pack: ContentPack) {
  const slug = slugify(name);
  return { id: contentId(pack.edition, slug), slug, source: pack.source, edition: pack.edition, name };
}
