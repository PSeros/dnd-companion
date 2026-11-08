import {
  type CharacterBuild,
  type ClassLevels,
  type CharacterNotes,
  type CharacterSpell,
  type CharacterState,
  type Companion,
  EMPTY_INVENTORY,
  EMPTY_NOTES,
  type Inventory,
} from '@dnd/domain';
import { customType, index, integer, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { user } from './auth';
import { campaigns, editionEnum } from './campaigns';

/** Ältere Zeilen kennen nicht jedes spätere Feld des Aufbaus; der Adapter ergänzt es beim Lesen. */
export type StoredCharacterBuild = Omit<
  CharacterBuild,
  'reassignedSpeciesIncreases' | 'classes' | 'featureChoices' | 'adjustments'
> &
  Partial<Pick<CharacterBuild, 'reassignedSpeciesIncreases' | 'featureChoices' | 'adjustments'>> & {
    readonly classes: readonly (Omit<ClassLevels, 'levelUps'> & Partial<Pick<ClassLevels, 'levelUps'>>)[];
  };

/** Ältere Spielstände kennen die Tiergestalt noch nicht; der Adapter ergänzt sie beim Lesen. */
/** Wesen aus der Zeit vor den Wirkungen haben noch keine Liste. */
export type StoredCompanion = Omit<Companion, 'effects'> & Partial<Pick<Companion, 'effects'>>;

export type StoredCharacterState = Omit<CharacterState, 'wildShape'> & Partial<Pick<CharacterState, 'wildShape'>>;

/** Aufbau, Spielstand, Inventar und Zauber als JSON: Sie ändern sich mit den Regeln, ohne dass jede Änderung eine Migration braucht. */
export const characters = pgTable(
  'characters',
  {
    id: uuid('id').primaryKey(),
    ownerId: text('owner_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    edition: editionEnum('edition').notNull(),
    /** Wird das Abenteuer gelöscht, spielt der Charakter in keinem mehr. */
    campaignId: uuid('campaign_id').references(() => campaigns.id, { onDelete: 'set null' }),
    build: jsonb('build').$type<StoredCharacterBuild>().notNull(),
    state: jsonb('state').$type<StoredCharacterState>().notNull(),
    inventory: jsonb('inventory').$type<Inventory>().notNull().default(EMPTY_INVENTORY),
    spells: jsonb('spells').$type<readonly CharacterSpell[]>().notNull().default([]),
    wildShapeForms: jsonb('wild_shape_forms').$type<readonly string[]>().notNull().default([]),
    companions: jsonb('companions').$type<readonly StoredCompanion[]>().notNull().default([]),
    favoriteCreatureIds: jsonb('favorite_creature_ids').$type<readonly string[]>().notNull().default([]),
    notes: jsonb('notes').$type<CharacterNotes>().notNull().default(EMPTY_NOTES),
    profile: text('profile').notNull().default(''),
    portraitUpdatedAt: timestamp('portrait_updated_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
    version: integer('version').notNull(),
  },
  (table) => [
    index('characters_owner_id_idx').on(table.ownerId),
    index('characters_campaign_id_idx').on(table.campaignId),
  ],
);

/** Drizzle kennt `bytea` nicht als eigenen Spaltentyp; node-postgres liefert dafür einen Buffer. */
export const bytea = customType<{ data: Uint8Array; driverData: Buffer }>({
  dataType: () => 'bytea',
  toDriver: (value) => Buffer.from(value),
  fromDriver: (value) => new Uint8Array(value),
});

/** Bilddaten in eigener Tabelle, damit Charakterlisten sie nicht mitladen */
export const characterPortraits = pgTable('character_portraits', {
  characterId: uuid('character_id')
    .primaryKey()
    .references(() => characters.id, { onDelete: 'cascade' }),
  contentType: text('content_type').notNull(),
  data: bytea('data').notNull(),
});
