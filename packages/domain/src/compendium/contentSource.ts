import type { Edition } from '../campaign/edition';

export const CONTENT_SOURCES = ['srd51', 'srd521', 'homebrew'] as const;

/** Inhaltspaket der Instanz, z. B. `pack:phb-2024` */
export type PackSource = `pack:${string}`;
export type ContentSource = (typeof CONTENT_SOURCES)[number] | PackSource;

/**
 * Die Kennung eines Eintrags aus SRD oder Paket hängt nur an Regelversion und Kennung, nicht an der Quelle: Ersetzt
 * ein Paket den SRD-Text oder wandert ein Eintrag in ein anderes Paket, finden Charaktere ihn weiter.
 */
export function contentId(edition: Edition, slug: string): string {
  return `${edition}:${slug}`;
}

/** Homebrew ersetzt nichts und steht neben gleichnamigen Einträgen, darum bleibt seine Quelle in der Kennung. */
export function homebrewId(slug: string): string {
  return `homebrew:${slug}`;
}

export function packSource(packId: string): PackSource {
  return `pack:${packId}`;
}

export function isPackSource(source: ContentSource): source is PackSource {
  return source.startsWith('pack:');
}

export function packIdOf(source: PackSource): string {
  return source.slice('pack:'.length);
}
