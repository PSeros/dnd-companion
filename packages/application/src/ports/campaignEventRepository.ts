import type { CampaignId } from '@dnd/domain';
import type { EncounterLogEntry } from '../encounters/encounterLog';
import type { LiveTopics } from '../encounters/liveTopics';

export interface CampaignNews {
  readonly topics: LiveTopics;
  /** Zeilen für den Verlauf der Spielleitung; ohne sie entsteht ein reines Weck-Ereignis. */
  readonly entries?: readonly EncounterLogEntry[];
}

/**
 * Die Ereignistabelle (ADR 0002): Jede Zeile weckt die offenen Verbindungen auf, Einträge sind zugleich der Verlauf
 * der Spielleitung.
 */
export interface CampaignEventRepository {
  record(campaignId: CampaignId, news: CampaignNews): Promise<void>;
  /** Neueste zuerst */
  log(campaignId: CampaignId): Promise<readonly EncounterLogEntry[]>;
  clear(campaignId: CampaignId): Promise<void>;
}
