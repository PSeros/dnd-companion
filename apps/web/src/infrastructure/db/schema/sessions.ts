import type { CharacterId, UserId } from '@dnd/domain';
import { date, index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';
import { campaigns } from './campaigns';
import { visibilityEnum } from './wiki';

export const playSessions = pgTable(
  'play_sessions',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    number: integer('number').notNull(),
    title: text('title').notNull(),
    playedOn: date('played_on', { mode: 'string' }).notNull(),
    inGameDay: text('in_game_day').notNull(),
    heroIds: jsonb('hero_ids').$type<readonly CharacterId[]>().notNull(),
    recap: text('recap').notNull(),
    report: text('report').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [uniqueIndex('play_sessions_campaign_id_number_idx').on(table.campaignId, table.number)],
);

export const sessionContributions = pgTable(
  'session_contributions',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    sessionId: uuid('session_id')
      .notNull()
      .references(() => playSessions.id, { onDelete: 'cascade' }),
    // Ohne Fremdschlüssel: Beiträge für die Gruppe bleiben, auch wenn das Konto des Verfassers verschwindet.
    authorId: text('author_id').notNull(),
    body: text('body').notNull(),
    visibility: visibilityEnum('visibility').notNull(),
    sharedWith: jsonb('shared_with').$type<readonly UserId[]>().notNull(),
    // Nur für die Reihenfolge: In der Session stehen Beiträge so, wie sie geschrieben wurden.
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [
    index('session_contributions_session_id_idx').on(table.sessionId),
    index('session_contributions_campaign_id_idx').on(table.campaignId),
  ],
);
