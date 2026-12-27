import {
  type Background,
  type ContentPack,
  type Feature,
  type Item,
  type Monster,
  packSource,
  slugify,
  type Species,
  type Spell,
} from '@dnd/domain';
import { parse } from 'yaml';
import { z } from 'zod';
import { entrySchema, manifestSchema } from './contentPackSchema';
import { type FrontmatterDocument, parseFrontmatter } from './frontmatter';
import { toBackground, toFeature, toItem, toMonster, toSpecies, toSpell } from './packEntries';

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
  readonly species: readonly Located<Species>[];
  readonly backgrounds: readonly Located<Background>[];
  readonly items: readonly Located<Item>[];
  readonly monsters: readonly Located<Monster>[];
  readonly problems: readonly ContentPackProblem[];
}

export const MANIFEST_FILE = 'paket.yaml';

const GERMAN_MESSAGES = { error: z.locales.de().localeError };

/** Fehlerhafte Einträge werden gemeldet und übersprungen; der Rest des Pakets gilt. */
export function parseContentPack(folder: PackFolder): ParsedContentPack {
  const manifest = readManifest(folder);
  if (!manifest.ok) {
    return {
      pack: null,
      spells: [],
      features: [],
      species: [],
      backgrounds: [],
      items: [],
      monsters: [],
      problems: [manifest.problem],
    };
  }
  const id = slugify(folder.name);
  const pack: ContentPack = { id, source: packSource(id), ...manifest.value };
  const results = folder.files.map((file) => readEntry({ ...file, path: `${folder.name}/${file.path}` }, pack));
  return {
    pack,
    spells: results.flatMap((result) => (result.kind === 'spell' ? [result.located] : [])),
    features: results.flatMap((result) => (result.kind === 'feature' ? [result.located] : [])),
    species: results.flatMap((result) => (result.kind === 'species' ? [result.located] : [])),
    backgrounds: results.flatMap((result) => (result.kind === 'background' ? [result.located] : [])),
    items: results.flatMap((result) => (result.kind === 'item' ? [result.located] : [])),
    monsters: results.flatMap((result) => (result.kind === 'monster' ? [result.located] : [])),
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
  | { readonly kind: 'species'; readonly located: Located<Species> }
  | { readonly kind: 'background'; readonly located: Located<Background> }
  | { readonly kind: 'item'; readonly located: Located<Item> }
  | { readonly kind: 'monster'; readonly located: Located<Monster> }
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
  const located = <T>(value: T): Located<T> => ({ file, entry: value, replaces });
  switch (entry.type) {
    case 'spell':
      return { kind: 'spell', located: located(toSpell(entry, document.body, pack)) };
    case 'species':
      return { kind: 'species', located: located(toSpecies(entry, document.body, pack)) };
    case 'background':
      return { kind: 'background', located: located(toBackground(entry, document.body, pack)) };
    case 'item':
      return { kind: 'item', located: located(toItem(entry, document.body, pack)) };
    case 'monster': {
      const monster = attempt(file, () => toMonster(entry, document.body, pack));
      return monster.ok
        ? { kind: 'monster', located: located(monster.value) }
        : { kind: 'problem', problem: monster.problem };
    }
    default:
      return { kind: 'feature', located: located(toFeature(entry, document.body, pack)) };
  }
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
