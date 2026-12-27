import { ConcurrentModificationError, type EncounterRepository } from '@dnd/application';
import {
  asCampaignId,
  asEncounterId,
  type CampaignId,
  type Combatant,
  type Encounter,
  type EncounterId,
  type EncounterStatus,
  type FoeCombatant,
} from '@dnd/domain';
import { and, asc, eq, inArray, ne } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { encounters } from '../db/schema';

type Row = typeof encounters.$inferSelect;

export class DrizzleEncounterRepository implements EncounterRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: EncounterId): Promise<Encounter | null> {
    const [row] = await this.db.select().from(encounters).where(eq(encounters.id, id));
    return row === undefined ? null : toEncounter(row);
  }

  async findLive(campaignId: CampaignId): Promise<Encounter | null> {
    return (await this.findLiveByCampaigns([campaignId]))[0] ?? null;
  }

  async liveStatus(campaignId: CampaignId): Promise<EncounterStatus | null> {
    const [row] = await this.db
      .select({ status: encounters.status })
      .from(encounters)
      .where(and(eq(encounters.campaignId, campaignId), ne(encounters.status, 'preparing')));
    return row?.status ?? null;
  }

  async findLiveByCampaigns(campaignIds: readonly CampaignId[]): Promise<readonly Encounter[]> {
    if (campaignIds.length === 0) {
      return [];
    }
    const rows = await this.db
      .select()
      .from(encounters)
      .where(and(inArray(encounters.campaignId, [...campaignIds]), ne(encounters.status, 'preparing')));
    return rows.map(toEncounter);
  }

  async findSaved(campaignId: CampaignId): Promise<readonly Encounter[]> {
    const rows = await this.db
      .select()
      .from(encounters)
      .where(and(eq(encounters.campaignId, campaignId), eq(encounters.status, 'preparing')))
      .orderBy(asc(encounters.name));
    return rows.map(toEncounter);
  }

  async save(encounter: Encounter): Promise<void> {
    if (encounter.version === 0) {
      await this.insert(encounter);
    } else {
      await this.update(encounter);
    }
  }

  async delete(id: EncounterId): Promise<void> {
    await this.db.delete(encounters).where(eq(encounters.id, id));
  }

  private async insert(encounter: Encounter): Promise<void> {
    try {
      await this.db.insert(encounters).values({ ...columns(encounter), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('Encounter', encounter.id) : error;
    }
  }

  private async update(encounter: Encounter): Promise<void> {
    const updated = await this.db
      .update(encounters)
      .set({ ...columns(encounter), version: encounter.version + 1 })
      .where(and(eq(encounters.id, encounter.id), eq(encounters.version, encounter.version)))
      .returning({ id: encounters.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('Encounter', encounter.id);
    }
  }
}

function columns(encounter: Encounter) {
  return {
    id: encounter.id,
    campaignId: encounter.campaignId,
    name: encounter.name,
    status: encounter.status,
    round: encounter.round,
    turnId: encounter.turnId,
    combatants: encounter.combatants,
  };
}

function toEncounter(row: Row): Encounter {
  return {
    id: asEncounterId(row.id),
    campaignId: asCampaignId(row.campaignId),
    name: row.name,
    status: row.status,
    round: row.round,
    turnId: row.turnId,
    combatants: row.combatants.map(withCurrentShape),
    version: row.version,
  };
}

/** Gegner aus Kämpfen von vor der Einzel-Initiative kennen das Feld nicht; sie würfelten gemeinsam. */
function withCurrentShape(combatant: Combatant): Combatant {
  return combatant.kind === 'foe' && !('individualInitiative' in combatant)
    ? { ...(combatant as Omit<FoeCombatant, 'individualInitiative'>), individualInitiative: false }
    : combatant;
}
