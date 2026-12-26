import type { CampaignId, WikiPage, WikiPageId } from '@dnd/domain';

/** Eine Seite ohne Text und Steckbrief, mit dem, was über ihre Sichtbarkeit entscheidet */
export type WikiPageOutline = Pick<
  WikiPage,
  'id' | 'title' | 'type' | 'parentId' | 'visibility' | 'authorId' | 'sharedWith'
>;

export interface WikiPageRepository {
  findById(id: WikiPageId): Promise<WikiPage | null>;
  /** Alle Seiten samt Text, für Suche und Umbenennungen; gefiltert wird im Use Case. */
  findByCampaign(campaignId: CampaignId): Promise<readonly WikiPage[]>;
  /** Alle Seiten ohne ihre Texte, für Baum und Linkziele; gefiltert wird im Use Case. */
  outlinesByCampaign(campaignId: CampaignId): Promise<readonly WikiPageOutline[]>;
  /**
   * Vorauswahl für Rückverweise: jede Seite, die im Text, im Steckbrief oder über ihre Vorlage auf den Titel verlinkt.
   * Es dürfen weitere dabei sein; ob der Link zählt und wer ihn sehen darf, entscheidet der Use Case.
   */
  findMentioning(campaignId: CampaignId, title: string): Promise<readonly WikiPage[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(page: WikiPage): Promise<void>;
  delete(id: WikiPageId): Promise<void>;
}
