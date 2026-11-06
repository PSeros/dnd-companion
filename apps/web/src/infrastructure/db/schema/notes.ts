import type { UserId } from '@dnd/domain';
import { boolean, index, integer, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { campaigns } from './campaigns';
import { visibilityEnum } from './wiki';

export const notes = pgTable(
  'notes',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    // Ohne Fremdschlüssel: Notizen für die Gruppe bleiben, auch wenn das Konto des Verfassers verschwindet.
    authorId: text('author_id').notNull(),
    title: text('title').notNull(),
    body: text('body').notNull(),
    pinned: boolean('pinned').notNull(),
    visibility: visibilityEnum('visibility').notNull(),
    sharedWith: jsonb('shared_with').$type<readonly UserId[]>().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [index('notes_campaign_id_idx').on(table.campaignId)],
);
