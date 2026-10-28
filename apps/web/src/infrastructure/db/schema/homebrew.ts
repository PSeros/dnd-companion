import { HOMEBREW_KINDS, type HomebrewContent } from '@dnd/domain';
import { index, integer, jsonb, pgEnum, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { user } from './auth';
import { campaigns, editionEnum } from './campaigns';

export const homebrewKindEnum = pgEnum('homebrew_kind', HOMEBREW_KINDS);

export const homebrewEntries = pgTable(
  'homebrew_entries',
  {
    id: uuid('id').primaryKey(),
    ownerId: text('owner_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    kind: homebrewKindEnum('kind').notNull(),
    edition: editionEnum('edition').notNull(),
    // Der Name steht zusätzlich als Spalte, damit Listen ohne JSON-Zugriff sortieren können.
    name: text('name').notNull(),
    content: jsonb('content').$type<HomebrewContent>().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [index('homebrew_entries_owner_id_idx').on(table.ownerId)],
);

export const homebrewShares = pgTable(
  'homebrew_shares',
  {
    entryId: uuid('entry_id')
      .notNull()
      .references(() => homebrewEntries.id, { onDelete: 'cascade' }),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
  },
  (table) => [
    primaryKey({ columns: [table.entryId, table.campaignId] }),
    index('homebrew_shares_campaign_id_idx').on(table.campaignId),
  ],
);
