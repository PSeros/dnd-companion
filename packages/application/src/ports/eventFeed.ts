import type { CampaignId, UserId } from '@dnd/domain';
import type { LiveTopics } from '../encounters/liveTopics';

export interface LiveNews {
  /** Die Kennung des neuesten Ereignisses */
  readonly id: number;
  readonly topics: LiveTopics;
}

/** Wird in kurzen Abständen abgefragt und läuft darum ohne Transaktion. */
export interface EventFeed {
  /** Die Kennung des neuesten Ereignisses; 0, wenn es keines gibt */
  latestEventId(campaignIds: readonly CampaignId[]): Promise<number>;
  /** Dasselbe über alle Abenteuer eines Benutzers, in einer Abfrage */
  latestEventIdFor(userId: UserId): Promise<number>;
  /** Was seit `after` geschah, zusammengefasst; null, wenn nichts geschah */
  newsSince(campaignIds: readonly CampaignId[], after: number): Promise<LiveNews | null>;
}
