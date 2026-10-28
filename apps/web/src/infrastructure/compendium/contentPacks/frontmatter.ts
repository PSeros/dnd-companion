import { parse } from 'yaml';

export interface FrontmatterDocument {
  readonly data: unknown;
  /** Markdown nach dem Kopf, ohne Leerraum am Rand */
  readonly body: string;
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/;

/**
 * Markdown mit YAML-Kopf zwischen zwei `---`-Zeilen. Ohne Kopf null – solche Dateien (README, Notizen) gehören
 * nicht zum Paket. Ungültiges YAML wirft einen Fehler mit Zeilenangabe.
 */
export function parseFrontmatter(text: string): FrontmatterDocument | null {
  const match = FRONTMATTER.exec(text.replace(/^\uFEFF/, ''));
  if (match === null) {
    return null;
  }
  return { data: parse(match[1] ?? ''), body: (match[2] ?? '').trim() };
}
