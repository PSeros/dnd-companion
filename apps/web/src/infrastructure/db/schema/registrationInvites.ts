import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { user } from './auth';

export const registrationInvites = pgTable('registration_invites', {
  token: text('token').primaryKey(),
  createdBy: text('created_by')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  maxUses: integer('max_uses'),
  uses: integer('uses').notNull(),
  revokedAt: timestamp('revoked_at', { withTimezone: true }),
  version: integer('version').notNull(),
});
