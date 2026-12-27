import {
  ABILITIES,
  ARMOR_TYPES,
  CHARACTER_CLASSES,
  CREATURE_SIZES,
  EDITIONS,
  FEAT_CATEGORIES,
  ITEM_CATEGORIES,
  ITEM_RARITIES,
  SKILLS,
  SPELL_SCHOOLS,
  SPELLCASTING_CLASSES,
} from '@dnd/domain';
import { parseDamageParts } from '@dnd/content/equipment';
import { z } from 'zod';
import { chargesSchema, itemMechanicsFields } from './itemPackSchema';
import { actionsField, mechanicsFields } from './mechanicsSchema';

const MAX_NAME_LENGTH = 80;
const MAX_SHORT_TEXT_LENGTH = 200;
const MAX_SPEED = 60;
const MAX_INCREASE = 3;

const name = z.string().trim().min(1).max(MAX_NAME_LENGTH);
const shortText = z.string().trim().min(1).max(MAX_SHORT_TEXT_LENGTH);
const level = z.int().min(1).max(20);
/** Kennung (oder Name) eines Eintrags mit anderem Namen, an dessen Stelle dieser tritt, z. B. „unheimlicher-strahl“ */
const replaces = shortText.optional();

/** `paket.yaml`: Anzeigename und Regelversion aller Einträge */
export const manifestSchema = z.strictObject({
  name,
  edition: z.coerce.string().pipe(z.enum(EDITIONS)),
});

const spellSchema = z.strictObject({
  type: z.literal('spell'),
  name,
  level: z.int().min(0).max(9),
  school: z.enum(SPELL_SCHOOLS),
  classes: z.array(z.enum(SPELLCASTING_CLASSES)).default([]),
  castingTime: shortText,
  range: shortText,
  /** Schreibweise des Regelwerks: „V, G, M (eine Prise Schwefel)“ */
  components: shortText,
  duration: shortText,
  ritual: z.boolean().default(false),
  /** Ohne Angabe: ja, wenn die Wirkungsdauer mit „Konzentration“ beginnt */
  concentration: z.boolean().optional(),
  higherLevels: z.string().trim().min(1).optional(),
  replaces,
  ...actionsField,
});

const classFeatureFields = {
  name,
  /** Gruppe: Klasse, Unterklasse oder Optionsliste („Schauerliche Anrufung“) */
  origin: name,
  class: z.enum(CHARACTER_CLASSES),
  level: level.optional(),
  prerequisite: shortText.optional(),
  ...mechanicsFields,
  replaces,
};

const abilityIncrease = z.int().min(1).max(MAX_INCREASE);

/** Ohne `parent` ein Volk bzw. eine Spezies mit Größe und Bewegungsrate; mit `parent` eine Unterart (2014). */
const speciesSchema = z
  .strictObject({
    type: z.literal('species'),
    name,
    parent: name.optional(),
    sizes: z.array(z.enum(CREATURE_SIZES)).min(1).optional(),
    /** Meter */
    speed: z.number().positive().max(MAX_SPEED).optional(),
    /** Feste Erhöhungen, z. B. `{ dexterity: 2 }` */
    abilityScoreIncrease: z.partialRecord(z.enum(ABILITIES), abilityIncrease).optional(),
    /** Frei wählbare Erhöhungen, z. B. `{ count: 2, amount: 1 }` */
    abilityScoreChoice: z
      .strictObject({ count: z.int().min(1).max(ABILITIES.length), amount: abilityIncrease })
      .optional(),
    replaces,
  })
  .refine((entry) => entry.parent !== undefined || (entry.sizes !== undefined && entry.speed !== undefined), {
    message: 'sizes und speed fehlen (nur Unterarten mit parent dürfen sie weglassen)',
  });

const backgroundSchema = z.strictObject({
  type: z.literal('background'),
  name,
  skills: z.array(z.enum(SKILLS)).default([]),
  tools: shortText.optional(),
  languages: shortText.optional(),
  equipment: z.string().trim().min(1),
  /** 2024: die drei Attribute, die der Hintergrund erhöht */
  abilityScores: z.array(z.enum(ABILITIES)).max(ABILITIES.length).default([]),
  /** 2024: Herkunftstalent, z. B. „Eingeweihter der Magie (Kleriker)“ */
  feat: shortText.optional(),
  replaces,
});

const MAX_WEIGHT_KG = 1000;
const MAX_BONUS = 3;
const MAX_BUNDLE = 1000;
const MAX_ARMOR_CLASS = 30;
const MAX_SCALED_HIT_POINTS = 100;

/**
 * Werte stehen wie in den Tabellen des Regelwerks („50 GM“, „1W8 Hieb“, „Vielseitig (1W10)“). Magische Waffen und
 * Rüstungen übernehmen mit `base` die Werte einer Waffe oder Rüstung derselben Regelversion.
 */
const itemSchema = z.strictObject({
  type: z.literal('item'),
  name,
  category: z.enum(ITEM_CATEGORIES),
  /** Ohne Angabe nichtmagisch */
  rarity: z.enum(ITEM_RARITIES).optional(),
  attunement: z.boolean().default(false),
  attunementRequirement: shortText.optional(),
  cost: shortText.optional(),
  /** Kilogramm pro Stück */
  weight: z.number().min(0).max(MAX_WEIGHT_KG).optional(),
  bundle: z.int().min(1).max(MAX_BUNDLE).default(1),
  charges: chargesSchema.optional(),
  bonus: z.int().min(1).max(MAX_BONUS).optional(),
  /** Name oder Kennung einer Waffe bzw. Rüstung derselben Regelversion, z. B. „Kriegshammer“ */
  base: shortText.optional(),
  weapon: z
    .strictObject({
      category: z.enum(['simple', 'martial']),
      kind: z.enum(['melee', 'ranged']),
      /** Wie im Regelwerk, Zusatzschaden mit „+“: „1W8 Hieb + 1W4 Gift“; „−“ = kein Schaden */
      damage: shortText.refine((text) => parseDamageParts(text) !== null, {
        message: 'Schaden wie „1W8 Hieb“ oder „1W8 Hieb + 1W4 Gift“ angeben',
      }),
      /** Fest eingestelltes Angriffsattribut; ohne Angabe nach den Regeln */
      ability: z.enum(ABILITIES).optional(),
      properties: shortText.default('−'),
      mastery: shortText.optional(),
    })
    .optional(),
  armor: z
    .strictObject({
      type: z.enum(ARMOR_TYPES),
      armorClass: z.int().min(0).max(MAX_ARMOR_CLASS),
      strength: z.int().min(1).max(MAX_ARMOR_CLASS).optional(),
      stealthDisadvantage: z.boolean().default(false),
    })
    .optional(),
  container: z
    .strictObject({
      capacity: z.number().positive().max(MAX_WEIGHT_KG).optional(),
      weightless: z.boolean().default(false),
    })
    .optional(),
  ...itemMechanicsFields,
  replaces,
});

/** Der Wertekasten selbst steht unter dem Kopf, geschrieben wie im SRD. */
const monsterSchema = z.strictObject({
  type: z.literal('monster'),
  name,
  /** Wächst mit dem, der es ruft: TP = hitPoints + Klassenstufe × hitPointsPerLevel, dazu ÜB, Zauberangriff und SG */
  scaling: z
    .strictObject({
      class: z.enum(CHARACTER_CLASSES),
      hitPoints: z.int().min(0).max(MAX_SCALED_HIT_POINTS),
      hitPointsPerLevel: z.int().min(0).max(MAX_SCALED_HIT_POINTS),
    })
    .optional(),
  replaces,
});

/** Ein Eintrag pro Markdown-Datei; `type` bestimmt die übrigen Felder. */
export const entrySchema = z.discriminatedUnion('type', [
  spellSchema,
  z.strictObject({ type: z.literal('classFeature'), ...classFeatureFields }),
  z.strictObject({ type: z.literal('subclassFeature'), ...classFeatureFields }),
  z.strictObject({
    type: z.literal('speciesTrait'),
    name,
    /** Volk oder Unterart, zu der das Merkmal gehört */
    origin: name,
    /** Übergeordnetes Volk bei Unterarten; sonst wie `origin` */
    species: name.optional(),
    /** Ab dieser Charakterstufe (Segen der Rabenkönigin: Widerstand ab Stufe 3) */
    level: level.optional(),
    prerequisite: shortText.optional(),
    ...mechanicsFields,
    replaces,
  }),
  z.strictObject({
    type: z.literal('feat'),
    name,
    category: z.enum(FEAT_CATEGORIES).optional(),
    prerequisite: shortText.optional(),
    /** Halbtalente: eins dieser Attribute steigt um 1, `any` = jedes */
    abilityIncrease: z
      .union([z.array(z.enum(ABILITIES)).min(1), z.literal('any')])
      .transform((value) => (value === 'any' ? ABILITIES : value))
      .optional(),
    ...mechanicsFields,
    replaces,
  }),
  z.strictObject({ type: z.literal('backgroundFeature'), name, origin: name, replaces }),
  speciesSchema,
  backgroundSchema,
  itemSchema,
  monsterSchema,
]);

export type PackEntry = z.infer<typeof entrySchema>;
export type SpellPackEntry = Extract<PackEntry, { type: 'spell' }>;
export type SpeciesPackEntry = Extract<PackEntry, { type: 'species' }>;
export type BackgroundPackEntry = Extract<PackEntry, { type: 'background' }>;
export type ItemPackEntry = Extract<PackEntry, { type: 'item' }>;
export type MonsterPackEntry = Extract<PackEntry, { type: 'monster' }>;
export type FeaturePackEntry = Exclude<
  PackEntry,
  SpellPackEntry | SpeciesPackEntry | BackgroundPackEntry | ItemPackEntry | MonsterPackEntry
>;
