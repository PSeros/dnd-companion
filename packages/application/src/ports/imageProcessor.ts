import type { PortraitImage } from '@dnd/domain';

/** Bildbearbeitung ist ein Port: Die App verkleinert Uploads, Tests reichen sie unverändert durch. */
export interface ImageProcessor {
  /** Ein Hochformat-Bild in fester Größe und einem Webformat; wirft UnreadableImageError bei kaputten Dateien. */
  toPortrait(image: PortraitImage): Promise<PortraitImage>;
}
