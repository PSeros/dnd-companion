import { type CustomItem, ITEM_VISIBILITIES } from '@dnd/domain';
import { index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { campaigns, editionEnum } from './campaigns';

export const itemVisibilityEnum = pgEnum('item_visibility', ITEM_VISIBILITIES);

export const campaignItems = pgTable(
  'campaign_items',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    edition: editionEnum('edition').notNull(),
    // Der Name steht zusätzlich als Spalte, damit Listen ohne JSON-Zugriff sortieren können.
    name: text('name').notNull(),
    visibility: itemVisibilityEnum('visibility').notNull(),
    item: jsonb('item').$type<CustomItem>().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [index('campaign_items_campaign_id_idx').on(table.campaignId)],
);
