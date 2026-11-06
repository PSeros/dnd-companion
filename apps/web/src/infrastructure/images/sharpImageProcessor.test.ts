import { UnreadableImageError } from '@dnd/application';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { MAX_WIKI_IMAGE_EDGE, PORTRAIT_SIZE, SharpImageProcessor } from './sharpImageProcessor';

describe('SharpImageProcessor', () => {
  it('Given ein Querformat-PNG, When es zum Charakterbild wird, Then ist es ein WebP im Hochformat 600 × 800', async () => {
    const png = await sharp({ create: { width: 1200, height: 600, channels: 3, background: '#d6a84f' } })
      .png()
      .toBuffer();

    const portrait = await new SharpImageProcessor().toPortrait({
      bytes: new Uint8Array(png),
      contentType: 'image/png',
    });

    const metadata = await sharp(portrait.bytes).metadata();
    expect([portrait.contentType, metadata.format, metadata.width, metadata.height]).toEqual([
      'image/webp',
      'webp',
      PORTRAIT_SIZE.width,
      PORTRAIT_SIZE.height,
    ]);
  });

  it('Given eine große Karte im Querformat, When sie ins Wiki kommt, Then bleibt das Seitenverhältnis erhalten', async () => {
    const png = await sharp({ create: { width: 2000, height: 1000, channels: 3, background: '#d6a84f' } })
      .png()
      .toBuffer();

    const image = await new SharpImageProcessor().toWikiImage({ bytes: new Uint8Array(png), contentType: 'image/png' });

    const metadata = await sharp(image.bytes).metadata();
    expect([image.contentType, metadata.width, metadata.height]).toEqual([
      'image/webp',
      MAX_WIKI_IMAGE_EDGE,
      MAX_WIKI_IMAGE_EDGE / 2,
    ]);
  });

  it('Given eine Datei, die nur so heißt wie ein Bild, When sie verarbeitet wird, Then ist sie unlesbar', async () => {
    const processing = new SharpImageProcessor().toPortrait({
      bytes: new TextEncoder().encode('kein Bild'),
      contentType: 'image/png',
    });

    await expect(processing).rejects.toThrow(UnreadableImageError);
  });
});
