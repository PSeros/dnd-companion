import { readFileSync } from 'node:fs';
import { buildSrd51Compendium } from '../srd51/srd51Compendium';
import { buildSrd521Compendium } from '../srd521/srd521Compendium';

export interface GeneratedModule {
  /** Pfad relativ zu packages/content */
  readonly path: string;
  readonly source: string;
}

const HEADER = '// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.';
const SRD51_SOURCE = new URL('../../sources/srd51-de/srd51-de.md', import.meta.url);
const SRD521_SOURCE = new URL('../../sources/srd521-de/srd521-de.md', import.meta.url);

/** Alle generierten Datenmodule – genutzt vom Generator-Skript und vom Aktualitäts-Test. */
export function generatedModules(): readonly GeneratedModule[] {
  return [...srd51Modules(), ...srd521Modules()];
}

function srd51Modules(): GeneratedModule[] {
  const compendium = buildSrd51Compendium(readFileSync(SRD51_SOURCE, 'utf8'));
  if (compendium.unmatchedSpellListNames.length > 0) {
    throw new Error(`Zauberlisten ohne Beschreibung: ${compendium.unmatchedSpellListNames.join(', ')}`);
  }
  return [
    module({ path: 'src/generated/srd51Spells.ts', type: 'Spell', name: 'SRD51_SPELLS', data: compendium.spells }),
    module({
      path: 'src/generated/srd51Conditions.ts',
      type: 'ConditionRule',
      name: 'SRD51_CONDITIONS',
      data: compendium.conditions,
    }),
    module({
      path: 'src/generated/srd51Features.ts',
      type: 'Feature',
      name: 'SRD51_FEATURES',
      data: compendium.features,
    }),
  ];
}

function srd521Modules(): GeneratedModule[] {
  const compendium = buildSrd521Compendium(readFileSync(SRD521_SOURCE, 'utf8'));
  return [
    module({ path: 'src/generated/srd521Spells.ts', type: 'Spell', name: 'SRD521_SPELLS', data: compendium.spells }),
    module({
      path: 'src/generated/srd521Conditions.ts',
      type: 'ConditionRule',
      name: 'SRD521_CONDITIONS',
      data: compendium.conditions,
    }),
    module({
      path: 'src/generated/srd521Features.ts',
      type: 'Feature',
      name: 'SRD521_FEATURES',
      data: compendium.features,
    }),
  ];
}

function module(spec: { path: string; type: string; name: string; data: readonly unknown[] }): GeneratedModule {
  const source = [
    HEADER,
    `import type { ${spec.type} } from '@dnd/domain';`,
    '',
    `export const ${spec.name}: readonly ${spec.type}[] = ${JSON.stringify(spec.data, null, 2)};`,
    '',
  ].join('\n');
  return { path: spec.path, source };
}
