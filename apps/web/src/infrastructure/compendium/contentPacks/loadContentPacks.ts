import {
  type Background,
  type ContentPack,
  type EntryKey,
  type Feature,
  type Item,
  type Monster,
  type Overlay,
  type Replacement,
  type Species,
  type Spell,
  unmatchedReplacements,
} from '@dnd/domain';
import {
  type ContentPackProblem,
  type Located,
  type PackFolder,
  type ParsedContentPack,
  parseContentPack,
} from './parseContentPack';
import { readPackFolders } from './readPackFolders';

/** Ersetzung aus einem Paket; die Datei braucht es für Meldungen. */
export interface PackReplacement extends Replacement {
  readonly file: string;
}

export type PackOverlay<T extends EntryKey> = Overlay<T, PackReplacement>;

export interface LoadedContentPacks {
  readonly packs: readonly ContentPack[];
  readonly spells: PackOverlay<Spell>;
  readonly features: PackOverlay<Feature>;
  readonly species: PackOverlay<Species>;
  readonly backgrounds: PackOverlay<Background>;
  readonly items: PackOverlay<Item>;
  readonly monsters: PackOverlay<Monster>;
  readonly problems: readonly ContentPackProblem[];
}

/** Was Pakete überlagern können: die Einträge des SRD, an deren Stelle sie treten */
export type OverlayBase = Readonly<
  Record<'spells' | 'features' | 'species' | 'backgrounds' | 'items' | 'monsters', readonly EntryKey[]>
>;

const NO_ENTRIES = { entries: [], replaces: [] } as const;

export const NO_CONTENT_PACKS: LoadedContentPacks = {
  packs: [],
  spells: NO_ENTRIES,
  features: NO_ENTRIES,
  species: NO_ENTRIES,
  backgrounds: NO_ENTRIES,
  items: NO_ENTRIES,
  monsters: NO_ENTRIES,
  problems: [],
};

/**
 * Liest alle Pakete eines Ordners auf der Platte, etwa zum Prüfen und Hochladen; ist der Ordner nicht lesbar, gibt es
 * keine Pakete und eine Meldung.
 */
export async function readContentPacks(root: string): Promise<{ folders: PackFolder[]; loaded: LoadedContentPacks }> {
  try {
    const folders = await readPackFolders(root);
    return { folders, loaded: combineContentPacks(folders.map(parseContentPack)) };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const problem = { file: root, message: `Paketordner nicht lesbar: ${message}` };
    return { folders: [], loaded: { ...NO_CONTENT_PACKS, problems: [problem] } };
  }
}

/**
 * Jede Kennung gibt es pro Regelversion nur einmal über alle Pakete: Der erste Eintrag (Pakete alphabetisch) gilt,
 * jeder weitere wird gemeldet. Gegenüber dem SRD gilt dagegen das Paket (siehe `overlayEntries`).
 */
export function combineContentPacks(parsed: readonly ParsedContentPack[]): LoadedContentPacks {
  const spells = firstOfEach(parsed.flatMap((pack) => pack.spells));
  const features = firstOfEach(parsed.flatMap((pack) => pack.features));
  const species = firstOfEach(parsed.flatMap((pack) => pack.species));
  const backgrounds = firstOfEach(parsed.flatMap((pack) => pack.backgrounds));
  const items = firstOfEach(parsed.flatMap((pack) => pack.items));
  const monsters = firstOfEach(parsed.flatMap((pack) => pack.monsters));
  return {
    packs: parsed.flatMap((pack) => (pack.pack === null ? [] : [pack.pack])),
    spells: toOverlay(spells.kept),
    features: toOverlay(features.kept),
    species: toOverlay(species.kept),
    backgrounds: toOverlay(backgrounds.kept),
    items: toOverlay(items.kept),
    monsters: toOverlay(monsters.kept),
    problems: [
      ...parsed.flatMap((pack) => pack.problems),
      ...[spells, features, species, backgrounds, items, monsters].flatMap((collection) => collection.problems),
    ],
  };
}

/** Meldet `replaces`, deren Ziel es in der Basis (dem SRD) nicht gibt – sonst blieben beide Einträge stumm stehen. */
export function replacementProblems(packs: LoadedContentPacks, base: OverlayBase): ContentPackProblem[] {
  return [
    ...unmatchedReplacements(base.spells, packs.spells.replaces),
    ...unmatchedReplacements(base.features, packs.features.replaces),
    ...unmatchedReplacements(base.species, packs.species.replaces),
    ...unmatchedReplacements(base.backgrounds, packs.backgrounds.replaces),
    ...unmatchedReplacements(base.items, packs.items.replaces),
    ...unmatchedReplacements(base.monsters, packs.monsters.replaces),
  ].map(({ file, slug, edition }) => ({
    file,
    message: `replaces: „${slug}“ gibt es nach den Regeln von ${edition} nicht`,
  }));
}

function firstOfEach<T extends EntryKey>(
  located: readonly Located<T>[],
): { kept: Located<T>[]; problems: ContentPackProblem[] } {
  const firstFile = new Map<string, string>();
  const kept: Located<T>[] = [];
  const problems: ContentPackProblem[] = [];
  for (const candidate of located) {
    const { file, entry } = candidate;
    const key = `${entry.edition}:${entry.slug}`;
    const first = firstFile.get(key);
    if (first === undefined) {
      firstFile.set(key, file);
      kept.push(candidate);
    } else {
      problems.push({ file, message: `Gleiche Kennung „${entry.slug}“ wie in ${first} – übersprungen` });
    }
  }
  return { kept, problems };
}

function toOverlay<T extends EntryKey>(located: readonly Located<T>[]): PackOverlay<T> {
  return {
    entries: located.map(({ entry }) => entry),
    replaces: located.flatMap(({ file, entry, replaces }) =>
      replaces === null ? [] : [{ slug: replaces, edition: entry.edition, by: entry.slug, file }],
    ),
  };
}
