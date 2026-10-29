import {
  ABILITIES,
  CHARACTER_CLASSES,
  CREATURE_SIZES,
  EDITIONS,
  FEAT_CATEGORIES,
  SKILLS,
  SPELL_SCHOOLS,
  SPELLCASTING_CLASSES,
} from '@dnd/domain';
import { z } from 'zod';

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
});

const classFeatureFields = {
  name,
  /** Gruppe: Klasse, Unterklasse oder Optionsliste („Schauerliche Anrufung“) */
  origin: name,
  class: z.enum(CHARACTER_CLASSES),
  level: level.optional(),
  prerequisite: shortText.optional(),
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
    prerequisite: shortText.optional(),
    replaces,
  }),
  z.strictObject({
    type: z.literal('feat'),
    name,
    category: z.enum(FEAT_CATEGORIES).optional(),
    prerequisite: shortText.optional(),
    replaces,
  }),
  z.strictObject({ type: z.literal('backgroundFeature'), name, origin: name, replaces }),
  speciesSchema,
  backgroundSchema,
]);

export type PackEntry = z.infer<typeof entrySchema>;
export type SpellPackEntry = Extract<PackEntry, { type: 'spell' }>;
export type SpeciesPackEntry = Extract<PackEntry, { type: 'species' }>;
export type BackgroundPackEntry = Extract<PackEntry, { type: 'background' }>;
export type FeaturePackEntry = Exclude<PackEntry, SpellPackEntry | SpeciesPackEntry | BackgroundPackEntry>;
