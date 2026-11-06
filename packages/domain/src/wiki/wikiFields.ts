import type { WikiProperty } from './wikiContent';

/** Eine Umbenennung in der Vorlage; die Werte auf den Seiten ziehen mit. */
export interface WikiFieldRename {
  readonly from: string;
  readonly to: string;
}

/**
 * Was der Steckbrief einer Seite zeigt: die Felder ihrer Vorlage mit den Werten der Seite. Ohne Vorlage bleibt es bei
 * den Feldern, die die Seite hat. Werte gelöschter Felder bleiben gespeichert, nur unsichtbar: Eine Änderung an der
 * Vorlage soll nie die Daten aller Seiten vernichten.
 */
export function wikiPageFields(
  stored: readonly WikiProperty[],
  fields: readonly WikiProperty[] | null,
): readonly WikiProperty[] {
  if (fields === null) {
    return stored;
  }
  const values = new Map(stored.map((property) => [property.key, property.value]));
  return fields.map((field) => ({ key: field.key, value: values.get(field.key) ?? field.value }));
}

/** Eine Seite legt keine Felder an: Sie ändert nur Werte vorhandener Felder, ausgeblendete bleiben unberührt. */
export function storedFieldsAfterEdit(input: {
  readonly stored: readonly WikiProperty[];
  readonly edited: readonly WikiProperty[];
  readonly fields: readonly WikiProperty[] | null;
}): readonly WikiProperty[] {
  const allowed = new Set((input.fields ?? input.stored).map((property) => property.key));
  const kept = input.edited.filter((property) => allowed.has(property.key));
  const keptKeys = new Set(kept.map((property) => property.key));
  return [...kept, ...input.stored.filter((property) => !keptKeys.has(property.key))];
}

/** Alle Umbenennungen gelten gleichzeitig, auch ein Tausch zweier Felder. Ein leerer Wert verdrängt keinen vorhandenen. */
export function withRenamedFields(
  stored: readonly WikiProperty[],
  renames: readonly WikiFieldRename[],
): readonly WikiProperty[] {
  const targets = new Map(renames.map((rename) => [rename.from, rename.to]));
  const renamed = stored.map((property) => ({ key: targets.get(property.key) ?? property.key, value: property.value }));
  const byKey = new Map<string, string>();
  for (const { key, value } of renamed) {
    const known = byKey.get(key);
    byKey.set(key, known === undefined || known === '' ? value : known);
  }
  return [...byKey].map(([key, value]) => ({ key, value }));
}
