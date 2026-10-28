import {
  type ContentPack,
  contentId,
  type Edition,
  type Feature,
  featureSlug,
  packSource,
  parseSpellComponents,
  slugify,
  type Spell,
} from '@dnd/domain';
import { parse } from 'yaml';
import { z } from 'zod';
import { entrySchema, type FeaturePackEntry, manifestSchema, type SpellPackEntry } from './contentPackSchema';
import { type FrontmatterDocument, parseFrontmatter } from './frontmatter';

/** Ein Paketordner, wie er von der Platte kommt; Pfade relativ zum Ordner */
export interface PackFolder {
  readonly name: string;
  readonly manifest: string;
  readonly files: readonly PackFile[];
}

export interface PackFile {
  readonly path: string;
  readonly text: string;
}

export interface ContentPackProblem {
  /** Pfad relativ zum Paketverzeichnis, z. B. „phb-2024/zauber/feuerpfeil.md“ */
  readonly file: string;
  readonly message: string;
}

export interface Located<T> {
  readonly file: string;
  readonly entry: T;
  /** Kennung des Eintrags mit anderem Namen, an dessen Stelle dieser tritt (Feld `replaces`) */
  readonly replaces: string | null;
}

export interface ParsedContentPack {
  /** null, wenn `paket.yaml` fehlerhaft ist – dann wird das ganze Paket übersprungen */
  readonly pack: ContentPack | null;
  readonly spells: readonly Located<Spell>[];
  readonly features: readonly Located<Feature>[];
  readonly problems: readonly ContentPackProblem[];
}

export const MANIFEST_FILE = 'paket.yaml';

const GERMAN_MESSAGES = { error: z.locales.de().localeError };

/** Fehlerhafte Einträge werden gemeldet und übersprungen; der Rest des Pakets gilt. */
export function parseContentPack(folder: PackFolder): ParsedContentPack {
  const manifest = readManifest(folder);
  if (!manifest.ok) {
    return { pack: null, spells: [], features: [], problems: [manifest.problem] };
  }
  const id = slugify(folder.name);
  const pack: ContentPack = { id, source: packSource(id), ...manifest.value };
  const results = folder.files.map((file) => readEntry({ ...file, path: `${folder.name}/${file.path}` }, pack));
  return {
    pack,
    spells: results.flatMap((result) => (result.kind === 'spell' ? [result.located] : [])),
    features: results.flatMap((result) => (result.kind === 'feature' ? [result.located] : [])),
    problems: results.flatMap((result) => (result.kind === 'problem' ? [result.problem] : [])),
  };
}

type Outcome<T> =
  { readonly ok: true; readonly value: T } | { readonly ok: false; readonly problem: ContentPackProblem };

function readManifest(folder: PackFolder): Outcome<z.infer<typeof manifestSchema>> {
  const file = `${folder.name}/${MANIFEST_FILE}`;
  const data = attempt(file, () => parse(folder.manifest) as unknown);
  if (!data.ok) {
    return data;
  }
  const parsed = manifestSchema.safeParse(data.value, GERMAN_MESSAGES);
  return parsed.success
    ? { ok: true, value: parsed.data }
    : { ok: false, problem: { file, message: describe(parsed.error) } };
}

type EntryResult =
  | { readonly kind: 'spell'; readonly located: Located<Spell> }
  | { readonly kind: 'feature'; readonly located: Located<Feature> }
  | { readonly kind: 'problem'; readonly problem: ContentPackProblem }
  | { readonly kind: 'skipped' };

function readEntry(file: PackFile, pack: ContentPack): EntryResult {
  const document = attempt(file.path, () => parseFrontmatter(file.text));
  if (!document.ok) {
    return { kind: 'problem', problem: document.problem };
  }
  if (document.value === null) {
    return { kind: 'skipped' };
  }
  return toEntry(file.path, document.value, pack);
}

function toEntry(file: string, document: FrontmatterDocument, pack: ContentPack): EntryResult {
  const parsed = entrySchema.safeParse(document.data, GERMAN_MESSAGES);
  if (!parsed.success) {
    return { kind: 'problem', problem: { file, message: describe(parsed.error) } };
  }
  if (document.body === '') {
    return { kind: 'problem', problem: { file, message: 'Beschreibung fehlt (Text unter dem Kopf)' } };
  }
  const entry = parsed.data;
  const replaces = entry.replaces === undefined ? null : slugify(entry.replaces);
  return entry.type === 'spell'
    ? { kind: 'spell', located: { file, entry: toSpell(entry, document.body, pack), replaces } }
    : { kind: 'feature', located: { file, entry: toFeature(entry, document.body, pack), replaces } };
}

function toSpell(entry: SpellPackEntry, description: string, pack: ContentPack): Spell {
  const slug = slugify(entry.name);
  return {
    id: contentId(pack.source, slug),
    slug,
    source: pack.source,
    edition: pack.edition,
    name: entry.name,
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

function toFeature(entry: FeaturePackEntry, description: string, pack: ContentPack): Feature {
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

function describe(error: z.ZodError): string {
  return error.issues
    .map((issue) => (issue.path.length > 0 ? `${issue.path.join('.')}: ${issue.message}` : issue.message))
    .join('; ');
}

/** Fehler aus Fremdbibliotheken (z. B. YAML-Syntax) werden zur Meldung für die Datei. */
function attempt<T>(file: string, action: () => T): Outcome<T> {
  try {
    return { ok: true, value: action() };
  } catch (error) {
    return { ok: false, problem: { file, message: error instanceof Error ? error.message : String(error) } };
  }
}
