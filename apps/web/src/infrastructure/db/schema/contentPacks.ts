import { jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

/**
 * Inhaltspakete der Instanz (docs/content-packs.md), hochgeladen mit `pnpm content:push`. Gespeichert werden die
 * Dateien selbst; gelesen werden sie erst zur Laufzeit, damit neue Paketformate kein erneutes Hochladen brauchen.
 */
export const contentPacks = pgTable('content_packs', {
  /** Ordnername des Pakets */
  name: text('name').primaryKey(),
  manifest: text('manifest').notNull(),
  files: jsonb('files').$type<readonly { readonly path: string; readonly text: string }[]>().notNull(),
  uploadedAt: timestamp('uploaded_at', { withTimezone: true }).notNull(),
});
