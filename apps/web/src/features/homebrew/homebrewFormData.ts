import {
  ABILITIES,
  CHARACTER_CLASSES,
  FEAT_CATEGORIES,
  FEATURE_KINDS,
  type FeatureData,
  type HomebrewContent,
  type HomebrewKind,
  MAX_SPELL_LEVEL,
  SPELL_SCHOOLS,
  SPELLCASTING_CLASSES,
  type SpellData,
} from '@dnd/domain';
import { z } from 'zod';
import { featureMechanicsOf, type MechanicsDraft, spellMechanicsOf } from './mechanics/mechanicsDraft';
import { parseMechanicsDraft } from './mechanics/mechanicsSchema';

/** Feldnamen des Homebrew-Formulars – geteilt von Formular und Auswertung */
export const FIELD = {
  kind: 'kind',
  name: 'name',
  description: 'description',
  level: 'level',
  school: 'school',
  castingTime: 'castingTime',
  range: 'range',
  duration: 'duration',
  verbal: 'verbal',
  somatic: 'somatic',
  material: 'material',
  materialText: 'materialText',
  ritual: 'ritual',
  concentration: 'concentration',
  classes: 'classes',
  higherLevels: 'higherLevels',
  featureKind: 'featureKind',
  origin: 'origin',
  characterClass: 'characterClass',
  featureLevel: 'featureLevel',
  featCategory: 'featCategory',
  prerequisite: 'prerequisite',
  abilityIncrease: 'abilityIncrease',
  mechanics: 'mechanics',
} as const;

const checkbox = z
  .literal('on')
  .optional()
  .transform((value) => value === 'on');
const optionalText = z
  .string()
  .trim()
  .max(20_000)
  .optional()
  .transform((value) => value ?? '');
/**
 * Auswahlfelder ohne Wert senden „none“ (Radix-Select erlaubt keinen leeren Wert), Zahlenfelder senden „“, und Felder,
 * die das Formular für die gewählte Art ausblendet, fehlen ganz.
 */
export const NO_SELECTION = 'none';
const emptyAsNull = <T extends z.ZodType>(schema: T) =>
  z
    .union([z.literal(''), z.literal(NO_SELECTION), schema])
    .optional()
    .transform((value) =>
      value === undefined || value === '' || value === NO_SELECTION ? null : (value as z.infer<T>),
    );

const spellSchema = z.object({
  name: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(20_000),
  level: z.coerce.number().int().min(0).max(MAX_SPELL_LEVEL),
  school: z.enum(SPELL_SCHOOLS),
  castingTime: z.string().trim().min(1).max(200),
  range: z.string().trim().min(1).max(200),
  duration: z.string().trim().min(1).max(200),
  verbal: checkbox,
  somatic: checkbox,
  material: checkbox,
  materialText: optionalText,
  ritual: checkbox,
  concentration: checkbox,
  higherLevels: optionalText,
});

const featureSchema = z.object({
  name: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(20_000),
  featureKind: z.enum(FEATURE_KINDS),
  origin: optionalText,
  characterClass: emptyAsNull(z.enum(CHARACTER_CLASSES)),
  featureLevel: emptyAsNull(z.coerce.number().int().min(1).max(20)),
  featCategory: emptyAsNull(z.enum(FEAT_CATEGORIES)),
  prerequisite: optionalText,
});

const classesSchema = z.array(z.enum(SPELLCASTING_CLASSES));
const abilitiesSchema = z.array(z.enum(ABILITIES));

/**
 * Formular → Homebrew-Inhalt; null bei ungültigen Eingaben (die Domain prüft danach ihre eigenen Regeln). Der Baukasten
 * schickt seine Mechanik als JSON im Feld `mechanics`; fehlt es, bleibt der Eintrag reiner Text.
 */
export function homebrewContentFromForm(formData: FormData): HomebrewContent | null {
  const values = Object.fromEntries(formData);
  const mechanics = values[FIELD.mechanics] === undefined ? null : parseMechanicsDraft(values[FIELD.mechanics]);
  if (values[FIELD.mechanics] !== undefined && mechanics === null) {
    return null;
  }
  if (values[FIELD.kind] === 'spell') {
    const spell = spellSchema.safeParse(values);
    const classes = classesSchema.safeParse(formData.getAll(FIELD.classes));
    return spell.success && classes.success
      ? withSpellMechanics(spellContent(spell.data, classes.data), mechanics)
      : null;
  }
  const feature = featureSchema.safeParse(values);
  const abilities = abilitiesSchema.safeParse(formData.getAll(FIELD.abilityIncrease));
  return feature.success && abilities.success
    ? withFeatureMechanics(featureContent(feature.data, abilities.data), mechanics)
    : null;
}

function withSpellMechanics(content: SpellContent, draft: MechanicsDraft | null): SpellContent {
  return draft === null ? content : { kind: 'spell', spell: { ...content.spell, mechanics: spellMechanicsOf(draft) } };
}

function withFeatureMechanics(content: FeatureContent, draft: MechanicsDraft | null): FeatureContent {
  return draft === null ? content : { kind: 'feature', feature: { ...content.feature, ...featureMechanicsOf(draft) } };
}

type SpellContent = Extract<HomebrewContent, { readonly kind: 'spell' }>;
type FeatureContent = Extract<HomebrewContent, { readonly kind: 'feature' }>;

function spellContent(spell: z.infer<typeof spellSchema>, classes: z.infer<typeof classesSchema>): SpellContent {
  return {
    kind: 'spell',
    spell: {
      name: spell.name,
      level: spell.level,
      school: spell.school,
      ritual: spell.ritual,
      concentration: spell.concentration,
      castingTime: spell.castingTime,
      range: spell.range,
      components: {
        verbal: spell.verbal,
        somatic: spell.somatic,
        material: spell.material ? spell.materialText : null,
      },
      duration: spell.duration,
      classes,
      description: spell.description,
      higherLevels: spell.higherLevels === '' ? null : spell.higherLevels,
    },
  };
}

function featureContent(
  feature: z.infer<typeof featureSchema>,
  abilityIncrease: z.infer<typeof abilitiesSchema>,
): FeatureContent {
  const feat = feature.featureKind === 'feat';
  return {
    kind: 'feature',
    feature: {
      name: feature.name,
      kind: feature.featureKind,
      origin: feature.origin,
      characterClass: feature.characterClass,
      level: feature.featureLevel,
      featCategory: feat ? feature.featCategory : null,
      prerequisite: feature.prerequisite === '' ? null : feature.prerequisite,
      abilityIncrease: feat ? abilityIncrease : [],
      description: feature.description,
    },
  };
}

/** Zauber und Fähigkeiten haben ein Textformular; Gegenstände und Kreaturen haben eigene Editoren. */
export type TextHomebrewKind = Exclude<HomebrewKind, 'item' | 'creature'>;
export type TextHomebrewContent = Exclude<HomebrewContent, { readonly kind: 'item' | 'creature' }>;

/** Vorbelegung eines neuen Eintrags */
export function emptyHomebrewContent(kind: TextHomebrewKind): TextHomebrewContent {
  return kind === 'spell' ? { kind, spell: EMPTY_SPELL } : { kind, feature: EMPTY_FEATURE };
}

const EMPTY_SPELL: SpellData = {
  name: '',
  level: 1,
  school: 'evocation',
  ritual: false,
  concentration: false,
  castingTime: '1 Aktion',
  range: '',
  components: { verbal: true, somatic: true, material: null },
  duration: 'Unmittelbar',
  classes: [],
  description: '',
  higherLevels: null,
};

const EMPTY_FEATURE: FeatureData = {
  name: '',
  kind: 'feat',
  origin: '',
  characterClass: null,
  level: null,
  featCategory: null,
  prerequisite: null,
  description: '',
};
