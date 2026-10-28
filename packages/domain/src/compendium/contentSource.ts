export const CONTENT_SOURCES = ['srd51', 'srd521', 'homebrew'] as const;

/** Inhaltspaket der Instanz, z. B. `pack:phb-2024` */
export type PackSource = `pack:${string}`;
export type ContentSource = (typeof CONTENT_SOURCES)[number] | PackSource;

export function contentId(source: ContentSource, slug: string): string {
  return `${source}:${slug}`;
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
