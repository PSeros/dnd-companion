import { type CharacterName, type CharacterRepository, ConcurrentModificationError } from '@dnd/application';
import {
  asCampaignId,
  asCharacterId,
  asUserId,
  type CampaignId,
  type Character,
  type CharacterBuild,
  type CharacterId,
  characterNotes,
  type CharacterState,
  type Companion,
  type UserId,
} from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { characters } from '../db/schema';
import type { StoredCharacterBuild, StoredCharacterState, StoredCompanion } from '../db/schema/characters';
import {
  buildWithCurrentIds,
  inventoryWithCurrentIds,
  spellsWithCurrentIds,
  stateWithCurrentIds,
} from './legacyContentIds';
import { inventoryWithDefaults } from './storedInventory';

type CharacterRow = typeof characters.$inferSelect;

export class DrizzleCharacterRepository implements CharacterRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: CharacterId): Promise<Character | null> {
    const [row] = await this.db.select().from(characters).where(eq(characters.id, id));
    return row === undefined ? null : toCharacter(row);
  }

  async findByOwner(ownerId: UserId): Promise<readonly Character[]> {
    const rows = await this.db.select().from(characters).where(eq(characters.ownerId, ownerId));
    return rows.map(toCharacter);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly Character[]> {
    const rows = await this.db.select().from(characters).where(eq(characters.campaignId, campaignId));
    return rows.map(toCharacter);
  }

  async namesByCampaign(campaignId: CampaignId): Promise<readonly CharacterName[]> {
    const rows = await this.db
      .select({ id: characters.id, name: characters.name })
      .from(characters)
      .where(eq(characters.campaignId, campaignId));
    return rows.map((row) => ({ id: asCharacterId(row.id), name: row.name }));
  }

  async idsOwnedIn(campaignId: CampaignId, ownerId: UserId): Promise<readonly CharacterId[]> {
    const rows = await this.db
      .select({ id: characters.id })
      .from(characters)
      .where(and(eq(characters.campaignId, campaignId), eq(characters.ownerId, ownerId)));
    return rows.map((row) => asCharacterId(row.id));
  }

  async save(character: Character): Promise<void> {
    if (character.version === 0) {
      await this.insert(character);
    } else {
      await this.update(character);
    }
  }

  async delete(id: CharacterId): Promise<void> {
    await this.db.delete(characters).where(eq(characters.id, id));
  }

  private async insert(character: Character): Promise<void> {
    try {
      await this.db.insert(characters).values({ ...columns(character), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('Character', character.id) : error;
    }
  }

  private async update(character: Character): Promise<void> {
    const updated = await this.db
      .update(characters)
      .set({ ...columns(character), version: character.version + 1 })
      .where(and(eq(characters.id, character.id), eq(characters.version, character.version)))
      .returning({ id: characters.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('Character', character.id);
    }
  }
}

function columns(character: Character) {
  return {
    id: character.id,
    ownerId: character.ownerId,
    name: character.name,
    edition: character.edition,
    campaignId: character.campaignId,
    build: character.build,
    state: character.state,
    inventory: character.inventory,
    spells: character.spells,
    wildShapeForms: character.wildShapeForms,
    companions: character.companions,
    favoriteCreatureIds: character.favoriteCreatureIds,
    notes: character.notes,
    profile: character.profile,
    portraitUpdatedAt: character.portraitUpdatedAt,
    createdAt: character.createdAt,
    updatedAt: character.updatedAt,
  };
}

/** Ältere Charaktere kennen „Herkunft anpassen“, Stufenaufstiege, Wahlen und Anpassungen noch nicht. */
function buildOf(stored: StoredCharacterBuild): CharacterBuild {
  return {
    ...stored,
    reassignedSpeciesIncreases: stored.reassignedSpeciesIncreases ?? null,
    featureChoices: stored.featureChoices ?? [],
    adjustments: stored.adjustments ?? [],
    classes: stored.classes.map((levels) => ({ ...levels, levelUps: levels.levelUps ?? [] })),
  };
}

function companionOf(stored: StoredCompanion): Companion {
  return { ...stored, effects: stored.effects ?? [] };
}

function stateOf(stored: StoredCharacterState): CharacterState {
  return { ...stored, wildShape: stored.wildShape ?? null };
}

function toCharacter(row: CharacterRow): Character {
  return {
    id: asCharacterId(row.id),
    ownerId: asUserId(row.ownerId),
    name: row.name,
    edition: row.edition,
    campaignId: row.campaignId === null ? null : asCampaignId(row.campaignId),
    build: buildWithCurrentIds(buildOf(row.build), row.edition),
    state: stateWithCurrentIds(stateOf(row.state), row.edition),
    inventory: inventoryWithCurrentIds(inventoryWithDefaults(row.inventory), row.edition),
    spells: spellsWithCurrentIds(row.spells, row.edition),
    wildShapeForms: row.wildShapeForms,
    companions: row.companions.map(companionOf),
    favoriteCreatureIds: row.favoriteCreatureIds,
    // Ältere Zeilen haben nicht jedes Notizfeld.
    notes: characterNotes(row.notes),
    profile: row.profile,
    portraitUpdatedAt: row.portraitUpdatedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
