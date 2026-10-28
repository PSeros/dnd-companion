/** Schreibt die Datenmodule unter src/generated neu:  pnpm content:generate */
import { writeFileSync } from 'node:fs';
import { generatedModules } from '../src/generate/generatedModules';

for (const module of generatedModules()) {
  writeFileSync(new URL(`../${module.path}`, import.meta.url), module.source);
  console.log(`✓ ${module.path}`);
}
