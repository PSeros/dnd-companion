import { VISIBILITIES, type UserId, type WikiProperty } from '@dnd/domain';
import { type AnyPgColumn, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { campaigns } from './campaigns';
import { bytea } from './characters';

export const visibilityEnum = pgEnum('visibility', VISIBILITIES);

export const wikiPages = pgTable(
  'wiki_pages',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    // Ohne Fremdschlüssel: Seiten der Gruppe bleiben erhalten, auch wenn das Konto des Verfassers verschwindet.
    authorId: text('author_id').notNull(),
    title: text('title').notNull(),
    type: text('type').notNull(),
    parentId: uuid('parent_id').references((): AnyPgColumn => wikiPages.id, { onDelete: 'set null' }),
    templateId: uuid('template_id').references((): AnyPgColumn => wikiTemplates.id, { onDelete: 'set null' }),
    properties: jsonb('properties').$type<readonly WikiProperty[]>().notNull(),
    body: text('body').notNull(),
    visibility: visibilityEnum('visibility').notNull(),
    sharedWith: jsonb('shared_with').$type<readonly UserId[]>().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [index('wiki_pages_campaign_id_idx').on(table.campaignId)],
);

export const wikiTemplates = pgTable(
  'wiki_templates',
  {
    id: uuid('id').primaryKey(),
    campaignId: uuid('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    pageType: text('page_type').notNull(),
    properties: jsonb('properties').$type<readonly WikiProperty[]>().notNull(),
    body: text('body').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [index('wiki_templates_campaign_id_idx').on(table.campaignId)],
);

/** Bilddaten in eigener Tabelle, damit Baum und Backlinks sie nicht mitladen; Text und Bild ändern sich unabhängig. */
export const wikiPageImages = pgTable('wiki_page_images', {
  pageId: uuid('page_id')
    .primaryKey()
    .references(() => wikiPages.id, { onDelete: 'cascade' }),
  contentType: text('content_type').notNull(),
  data: bytea('data').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
});
