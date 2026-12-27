import type { EncounterLogEntry, LiveTopic } from '@dnd/application';
import { type Combatant, ENCOUNTER_STATUSES } from '@dnd/domain';
import { sql } from 'drizzle-orm';
import {
  bigint,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { campaigns } from './campaigns';

export const encounterStatusEnum = pgEnum('encounter_status', ENCOUNTER_STATUSES);

export const encounters = pgTable(
  'encounters',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    status: encounterStatusEnum('status').notNull(),
    round: integer('round').notNull(),
    turnId: text('turn_id'),
    combatants: jsonb('combatants').$type<readonly Combatant[]>().notNull(),
    version: integer('version').notNull(),
  },
  (table) => [
    index('encounters_campaign_id_idx').on(table.campaignId),
    // Beliebig viele gespeicherte Kämpfe, aber nur einer ist abgerufen.
    uniqueIndex('encounters_live_campaign_id_idx')
      .on(table.campaignId)
      .where(sql`${table.status} <> 'preparing'`),
  ],
);

/** Jede Zeile weckt die Live-Verbindungen; Einträge sind zugleich der Verlauf (ADR 0002). */
export const campaignEvents = pgTable(
  'campaign_events',
  {
    id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    entry: jsonb('entry').$type<EncounterLogEntry>(),
    /** null betrifft alle Seiten, auch bei Zeilen einer älteren Fassung der App */
    topics: text('topics').array().$type<LiveTopic[]>(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('campaign_events_campaign_id_id_idx').on(table.campaignId, table.id)],
);
