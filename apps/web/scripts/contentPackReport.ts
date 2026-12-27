import { resolve } from 'node:path';
import { readContentPacks, replacementProblems } from '../src/infrastructure/compendium/contentPacks/loadContentPacks';
import type { PackFolder } from '../src/infrastructure/compendium/contentPacks/parseContentPack';
import { srdBase } from '../src/infrastructure/compendium/srdWithPacksCatalog';

const COLLECTIONS = [
  ['spells', 'Zauber'],
  ['features', 'Fähigkeiten'],
  ['species', 'Völker/Spezies'],
  ['backgrounds', 'Hintergründe'],
  ['items', 'Gegenstände'],
  ['monsters', 'Wertekästen'],
] as const;

/** Liest und prüft die Pakete eines Ordners und nennt pro Paket, was es enthält, und jede fehlerhafte Datei. */
export async function reportContentPacks(directory: string): Promise<{ folders: PackFolder[]; valid: boolean }> {
  const { folders, loaded } = await readContentPacks(resolve(directory));
  const problems = [...loaded.problems, ...replacementProblems(loaded, srdBase(await import('@dnd/content')))];
  for (const pack of loaded.packs) {
    const counts = COLLECTIONS.map(([collection, label]) => {
      const count = loaded[collection].entries.filter((entry) => entry.source === pack.source).length;
      return `${count} ${label}`;
    });
    console.log(`✓ ${pack.name} (${pack.edition}, Kennung ${pack.id}): ${counts.join(', ')}`);
  }
  for (const problem of problems) {
    console.error(`✗ ${problem.file}: ${problem.message}`);
  }
  if (loaded.packs.length === 0 && problems.length === 0) {
    console.error(`✗ Kein Paket gefunden – fehlt die Datei paket.yaml?`);
  }
  return { folders, valid: problems.length === 0 && loaded.packs.length > 0 };
}

export function directoryArgument(command: string): string {
  const [directory] = process.argv.slice(2);
  if (directory === undefined) {
    throw new Error(`Aufruf: pnpm ${command} <ordner>`);
  }
  return directory;
}
