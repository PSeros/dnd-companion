import { index, integer, jsonb, pgEnum, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { CAMPAIGN_ROLES, type CampaignRules, DEFAULT_CAMPAIGN_RULES, EDITIONS } from '@dnd/domain';
import { user } from './auth';

export const editionEnum = pgEnum('edition', EDITIONS);
export const campaignRoleEnum = pgEnum('campaign_role', CAMPAIGN_ROLES);

export const campaigns = pgTable('campaigns', {
  id: uuid('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  edition: editionEnum('edition').notNull(),
  /** Optionale Regeln als JSON: Neue Regeln brauchen so keine Migration, ältere Zeilen ergänzt der Adapter. */
  rules: jsonb('rules').$type<Partial<CampaignRules>>().notNull().default(DEFAULT_CAMPAIGN_RULES),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
  version: integer('version').notNull(),
});

export const campaignMembers = pgTable(
  'campaign_members',
  {
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    role: campaignRoleEnum('role').notNull(),
    joinedAt: timestamp('joined_at', { withTimezone: true }).notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.campaignId, table.userId] }),
    index('campaign_members_user_id_idx').on(table.userId),
  ],
);

export const campaignInvites = pgTable(
  'campaign_invites',
  {
    token: text('token').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    createdBy: text('created_by')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    maxUses: integer('max_uses'),
    uses: integer('uses').notNull(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    version: integer('version').notNull(),
  },
  (table) => [index('campaign_invites_campaign_id_idx').on(table.campaignId)],
);
