import { type ImageProcessor, UnreadableImageError } from '@dnd/application';
import type { PortraitImage } from '@dnd/domain';
import sharp from 'sharp';

/** Hochformat wie die Charakterkarte (3 : 4); groß genug für die Karte, klein genug für Listen */
export const PORTRAIT_SIZE = { width: 600, height: 800 } as const;
const WEBP_QUALITY = 82;
export const MAX_WIKI_IMAGE_EDGE = 1000;

export class SharpImageProcessor implements ImageProcessor {
  async toPortrait(image: PortraitImage): Promise<PortraitImage> {
    return { bytes: await convert(image.bytes), contentType: 'image/webp' };
  }

  async toWikiImage(image: PortraitImage): Promise<PortraitImage> {
    return { bytes: await convertKeepingShape(image.bytes), contentType: 'image/webp' };
  }
}

/**
 * Dreht Handyfotos nach ihren EXIF-Angaben richtig und schneidet auf das Hochformat zu – dort, wo sharp das
 * Wesentliche vermutet (meist das Gesicht). Kaputte oder getarnte Dateien werden zur fachlichen Meldung.
 */
async function convert(bytes: Uint8Array): Promise<Uint8Array> {
  try {
    const output = await sharp(bytes)
      .rotate()
      .resize({ ...PORTRAIT_SIZE, fit: 'cover', position: 'attention' })
      .webp({ quality: WEBP_QUALITY })
      .toBuffer();
    return new Uint8Array(output);
  } catch {
    throw new UnreadableImageError();
  }
}

async function convertKeepingShape(bytes: Uint8Array): Promise<Uint8Array> {
  try {
    const output = await sharp(bytes)
      .rotate()
      .resize({ width: MAX_WIKI_IMAGE_EDGE, height: MAX_WIKI_IMAGE_EDGE, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toBuffer();
    return new Uint8Array(output);
  } catch {
    throw new UnreadableImageError();
  }
}
