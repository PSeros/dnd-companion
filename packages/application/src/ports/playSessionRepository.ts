import type { CampaignId, PlaySession, PlaySessionId } from '@dnd/domain';

/** Eine Session ohne ihre Texte */
export type PlaySessionSummary = Pick<PlaySession, 'id' | 'number' | 'title' | 'playedOn' | 'inGameDay'>;

export interface PlaySessionRepository {
  findById(id: PlaySessionId): Promise<PlaySession | null>;
  /** Alle Sessions samt Texten, für Suche und Umbenennungen */
  findByCampaign(campaignId: CampaignId): Promise<readonly PlaySession[]>;
  summariesByCampaign(campaignId: CampaignId): Promise<readonly PlaySessionSummary[]>;
  /**
   * Vorauswahl für Rückverweise: jede Session, die in Rückblick, Bericht oder einem Beitrag auf den Titel verlinkt.
   * Es dürfen weitere dabei sein; ob der Link zählt und wer ihn sehen darf, entscheidet der Use Case.
   */
  findMentioning(campaignId: CampaignId, title: string): Promise<readonly PlaySession[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError bei veralteter `version` oder vergebener Nummer. */
  save(session: PlaySession): Promise<void>;
  delete(id: PlaySessionId): Promise<void>;
}
