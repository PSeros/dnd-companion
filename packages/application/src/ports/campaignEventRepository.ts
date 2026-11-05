import type { CampaignId } from '@dnd/domain';
import type { EncounterLogEntry } from '../encounters/encounterLog';

/**
 * Die Ereignistabelle (ADR 0002): Jede Zeile weckt die offenen Verbindungen auf, Einträge sind zugleich der Verlauf
 * der Spielleitung.
 */
export interface CampaignEventRepository {
  /** Ohne Einträge entsteht ein reines Weck-Ereignis. */
  record(campaignId: CampaignId, entries: readonly EncounterLogEntry[]): Promise<void>;
  /** Neueste zuerst */
  log(campaignId: CampaignId): Promise<readonly EncounterLogEntry[]>;
  clear(campaignId: CampaignId): Promise<void>;
}
