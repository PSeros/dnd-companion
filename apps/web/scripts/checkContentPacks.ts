/**
 * Prüft Inhaltspakete, bevor die App sie lädt (siehe docs/content-packs.md):
 *
 *   pnpm content:check <ordner>
 *
 * Nennt pro Paket, was es enthält, und jede fehlerhafte Datei; mit Fehlern endet der Befehl mit Exit-Code 1.
 */
import { resolve } from 'node:path';
import { loadContentPacks, replacementProblems } from '../src/infrastructure/compendium/contentPacks/loadContentPacks';
import { srdBase } from '../src/infrastructure/compendium/staticCompendiumCatalog';

const [directory] = process.argv.slice(2);
if (directory === undefined) {
  throw new Error('Aufruf: pnpm content:check <ordner>');
}

const loaded = await loadContentPacks(resolve(directory));
const problems = [...loaded.problems, ...replacementProblems(loaded, srdBase(await import('@dnd/content')))];
for (const pack of loaded.packs) {
  const spells = loaded.spells.entries.filter((spell) => spell.source === pack.source).length;
  const features = loaded.features.entries.filter((feature) => feature.source === pack.source).length;
  console.log(`✓ ${pack.name} (${pack.edition}, Kennung ${pack.id}): ${spells} Zauber, ${features} Fähigkeiten`);
}
for (const problem of problems) {
  console.error(`✗ ${problem.file}: ${problem.message}`);
}
if (loaded.packs.length === 0 && problems.length === 0) {
  console.error(`✗ Kein Paket gefunden – fehlt die Datei paket.yaml?`);
}
process.exitCode = problems.length > 0 || loaded.packs.length === 0 ? 1 : 0;
