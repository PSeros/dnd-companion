import type { PortraitImage, WikiPageId } from '@dnd/domain';

/** Das Bild einer Wiki-Seite, getrennt von ihrer Version: Wer ein Bild tauscht, stört niemanden beim Schreiben. */
export interface WikiImageRepository {
  find(pageId: WikiPageId): Promise<PortraitImage | null>;
  /** Stand des Bildes für zwischenspeicherbare Links; null ohne Bild */
  updatedAt(pageId: WikiPageId): Promise<Date | null>;
  save(pageId: WikiPageId, image: PortraitImage, updatedAt: Date): Promise<void>;
  delete(pageId: WikiPageId): Promise<void>;
}
