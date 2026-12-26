import { type AnyColumn, type SQL, sql } from 'drizzle-orm';

const INSIDE_LINK = String.raw`[^\[\]]*`;

/**
 * Findet jeden Text, in dem der Titel in einer Linkklammer `[[…]]` steht. Als Vorauswahl darf das zu viel finden, aber
 * nie zu wenig: Umlaute und Sonderzeichen passen deshalb auf alles, denn Groß- und Kleinschreibung hängt dort an der
 * Locale der Datenbank, und in JSON-Spalten sind manche Zeichen maskiert.
 */
export function linkMentionPattern(title: string): string {
  return String.raw`\[\[` + INSIDE_LINK + title.trim().replaceAll(/[^A-Za-z0-9 ]+/g, INSIDE_LINK);
}

/** Text- oder JSON-Spalte, die den Titel in einer Linkklammer erwähnt */
export function mentionsInLink(column: AnyColumn, title: string): SQL {
  return sql`${column}::text ~* ${linkMentionPattern(title)}`;
}
