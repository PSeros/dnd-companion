import type { CampaignId, Encounter, EncounterId, EncounterStatus } from '@dnd/domain';

export interface EncounterRepository {
  findById(id: EncounterId): Promise<Encounter | null>;
  /** Der abgerufene Kampf eines Abenteuers; davon gibt es höchstens einen */
  findLive(campaignId: CampaignId): Promise<Encounter | null>;
  /** Nur der Status des abgerufenen Kampfs, ohne die Kämpfer; null, wenn keiner abgerufen ist */
  liveStatus(campaignId: CampaignId): Promise<EncounterStatus | null>;
  /** Abgerufene Kämpfe, auch solche, die die Mitspieler noch nicht sehen */
  findLiveByCampaigns(campaignIds: readonly CampaignId[]): Promise<readonly Encounter[]>;
  /** Die gespeicherten Kämpfe, nach Name sortiert */
  findSaved(campaignId: CampaignId): Promise<readonly Encounter[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(encounter: Encounter): Promise<void>;
  delete(id: EncounterId): Promise<void>;
}
