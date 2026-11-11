import { readFileSync } from 'node:fs';
import { buildSrd51Compendium } from '../srd51/srd51Compendium';
import { buildSrd521Compendium } from '../srd521/srd521Compendium';
import { composedText } from './composedText';

export interface GeneratedModule {
  /** Pfad relativ zu packages/content */
  readonly path: string;
  readonly source: string;
}

const HEADER = '// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.';
const SRD51_SOURCE = new URL('../../sources/srd51-de/srd51-de.md', import.meta.url);
const SRD521_SOURCE = new URL('../../sources/srd521-de/srd521-de.md', import.meta.url);

/** Was jedes SRD liefert: Sammlung im Kompendium, Typ und Name des Datenmoduls */
const COLLECTIONS = [
  { key: 'spells', type: 'Spell', name: 'Spells' },
  { key: 'conditions', type: 'ConditionRule', name: 'Conditions' },
  { key: 'features', type: 'Feature', name: 'Features' },
  { key: 'classes', type: 'ClassDescription', name: 'Classes' },
  { key: 'species', type: 'Species', name: 'Species' },
  { key: 'backgrounds', type: 'Background', name: 'Backgrounds' },
  { key: 'items', type: 'Item', name: 'Items' },
  { key: 'monsters', type: 'Monster', name: 'Monsters' },
] as const;

type Compendium = Readonly<Record<(typeof COLLECTIONS)[number]['key'], readonly unknown[]>>;

/** Alle generierten Datenmodule – genutzt vom Generator-Skript und vom Aktualitäts-Test. */
export function generatedModules(): readonly GeneratedModule[] {
  return [...modulesOf('srd51', srd51Compendium()), ...modulesOf('srd521', srd521Compendium())];
}

function srd51Compendium(): Compendium {
  const compendium = buildSrd51Compendium(readFileSync(SRD51_SOURCE, 'utf8'));
  if (compendium.unmatchedSpellListNames.length > 0) {
    throw new Error(`Zauberlisten ohne Beschreibung: ${compendium.unmatchedSpellListNames.join(', ')}`);
  }
  return compendium;
}

function srd521Compendium(): Compendium {
  return buildSrd521Compendium(readFileSync(SRD521_SOURCE, 'utf8'));
}

/** z. B. src/generated/srd51Spells.ts mit `SRD51_SPELLS` */
function modulesOf(prefix: 'srd51' | 'srd521', compendium: Compendium): GeneratedModule[] {
  return COLLECTIONS.map(({ key, type, name }) =>
    module({
      path: `src/generated/${prefix}${name}.ts`,
      type,
      name: `${prefix.toUpperCase()}_${name.toUpperCase()}`,
      data: compendium[key],
    }),
  );
}

function module(spec: { path: string; type: string; name: string; data: readonly unknown[] }): GeneratedModule {
  const source = [
    HEADER,
    `import type { ${spec.type} } from '@dnd/domain';`,
    '',
    `export const ${spec.name}: readonly ${spec.type}[] = ${JSON.stringify(spec.data, composedText, 2)};`,
    '',
  ].join('\n');
  return { path: spec.path, source };
}
