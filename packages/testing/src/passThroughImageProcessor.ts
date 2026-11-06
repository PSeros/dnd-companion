import type { ImageProcessor } from '@dnd/application';
import type { PortraitImage } from '@dnd/domain';

/** Reicht Bilder unverändert durch, nur als WebP ausgewiesen – wie die echte Verkleinerung es liefern würde. */
export class PassThroughImageProcessor implements ImageProcessor {
  async toPortrait(image: PortraitImage): Promise<PortraitImage> {
    return { bytes: image.bytes, contentType: 'image/webp' };
  }

  async toWikiImage(image: PortraitImage): Promise<PortraitImage> {
    return { bytes: image.bytes, contentType: 'image/webp' };
  }
}
