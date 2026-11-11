/** Kennungen bleiben, wie sie sind: Bestehende Charaktere verweisen auf sie. */
const IDENTIFIERS = new Set(['id', 'slug']);

/**
 * Ersatzfunktion für `JSON.stringify`: Der PDF-Extraktor liefert manche Umlaute zerlegt (u + ¨). Zusammengesetzt
 * finden Suche und Namensvergleiche („Einflüsterung“ als gewährter Zauber) die Einträge wieder.
 */
export function composedText(key: string, value: unknown): unknown {
  return typeof value === 'string' && !IDENTIFIERS.has(key) ? value.normalize('NFC') : value;
}
