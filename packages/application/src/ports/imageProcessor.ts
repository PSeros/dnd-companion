import type { PortraitImage } from '@dnd/domain';

/** Bildbearbeitung ist ein Port: Die App verkleinert Uploads, Tests reichen sie unverändert durch. */
export interface ImageProcessor {
  /** Ein Hochformat-Bild in fester Größe und einem Webformat; wirft UnreadableImageError bei kaputten Dateien. */
  toPortrait(image: PortraitImage): Promise<PortraitImage>;
  /** Ein Bild fürs Wiki: bleibt im Seitenverhältnis, weil Karten und Orte selten Hochformat sind. */
  toWikiImage(image: PortraitImage): Promise<PortraitImage>;
}
