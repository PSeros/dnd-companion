import type { CampaignId } from '@dnd/domain';

/** Wird in kurzen Abständen abgefragt und läuft darum ohne Transaktion. */
export interface EventFeed {
  /** Die Kennung des neuesten Ereignisses; 0, wenn es keines gibt */
  latestEventId(campaignIds: readonly CampaignId[]): Promise<number>;
}
