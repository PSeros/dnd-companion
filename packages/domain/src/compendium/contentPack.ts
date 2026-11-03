import type { Edition } from '../campaign/edition';
import type { PackSource } from './contentSource';

/**
 * Inhaltspaket einer Instanz: Inhalte, die die Runde selbst pflegt (z. B. aus ihren Büchern), für alle Benutzer
 * sichtbar wie das SRD. Es liegt als Dateien neben der App, nie im Repository.
 */
export interface ContentPack {
  /** Aus dem Ordnernamen, z. B. „phb-2024“ */
  readonly id: string;
  readonly source: PackSource;
  readonly name: string;
  readonly edition: Edition;
}

/** Ein Eintrag ist durch Kennung und Regelversion eindeutig. */
export interface EntryKey {
  readonly slug: string;
  readonly edition: Edition;
}

/**
 * Paketeinträge über einer Basis (dem SRD). `replaces` nennt Basiseinträge mit anderem Namen, an deren Stelle ein
 * Paketeintrag tritt – etwa „Schauriger Strahl“ statt „Unheimlicher Strahl“.
 */
export interface Overlay<T extends EntryKey, R extends Replacement = Replacement> {
  readonly entries: readonly T[];
  readonly replaces: readonly R[];
}

/** Der Basiseintrag, an dessen Stelle der Paketeintrag mit der Kennung `by` tritt */
export interface Replacement extends EntryKey {
  readonly by: string;
}

/** Paketeinträge ersetzen Einträge gleicher Kennung und Regelversion (etwa den SRD-Text), alle anderen kommen hinzu. */
export function overlayEntries<T extends EntryKey & { readonly id: string }>(
  base: readonly T[],
  overlay: Overlay<T>,
): T[] {
  const removed = new Set(overlay.replaces.map(keyOf));
  const kept = base.filter((entry) => !removed.has(keyOf(entry)));
  const replacements = new Map(overlay.entries.map((entry) => [keyOf(entry), entry]));
  const keptKeys = new Set(kept.map(keyOf));
  return [
    ...kept.map((entry) => replacements.get(keyOf(entry)) ?? entry),
    ...overlay.entries.filter((entry) => !keptKeys.has(keyOf(entry))).map(withReplacedId(base, overlay.replaces)),
  ];
}

/**
 * Wer per `replaces` an die Stelle eines Basiseintrags tritt, übernimmt dessen Kennung: Charaktere mit dem alten
 * Eintrag behalten ihn, und ohne das Paket kehrt der Basiseintrag unter derselben Kennung zurück.
 */
function withReplacedId<T extends EntryKey & { readonly id: string }>(
  base: readonly T[],
  replaces: readonly Replacement[],
): (entry: T) => T {
  const baseIds = new Map(base.map((entry) => [keyOf(entry), entry.id]));
  const replacedIds = new Map(
    replaces.flatMap((replacement) => {
      const id = baseIds.get(keyOf(replacement));
      return id === undefined ? [] : [[keyOf({ slug: replacement.by, edition: replacement.edition }), id] as const];
    }),
  );
  return (entry) => {
    const id = replacedIds.get(keyOf(entry));
    return id === undefined ? entry : { ...entry, id };
  };
}

/** Ersetzungen, deren Ziel es in der Basis nicht gibt – meist ein Tippfehler in der Kennung */
export function unmatchedReplacements<R extends EntryKey>(base: readonly EntryKey[], replaces: readonly R[]): R[] {
  const baseKeys = new Set(base.map(keyOf));
  return replaces.filter((replacement) => !baseKeys.has(keyOf(replacement)));
}

function keyOf(entry: EntryKey): string {
  return `${entry.edition}:${entry.slug}`;
}
