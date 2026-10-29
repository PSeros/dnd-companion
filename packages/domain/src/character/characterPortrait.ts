/** Ein Bild, wie es hochgeladen oder gespeichert wird */
export interface PortraitImage {
  readonly bytes: Uint8Array;
  readonly contentType: string;
}

export const PORTRAIT_CONTENT_TYPES: readonly string[] = ['image/jpeg', 'image/png', 'image/webp'];

/** Unter der Anfragegrenze von Hosting-Plattformen (Vercel: 4,5 MB); große Fotos verkleinert vorher der Browser. */
export const MAX_PORTRAIT_UPLOAD_BYTES = 4 * 1024 * 1024;

export class InvalidPortraitError extends Error {
  constructor(reason: 'type' | 'size' | 'empty') {
    super(`Ungültiges Charakterbild: ${reason}`);
    this.name = 'InvalidPortraitError';
  }
}

export function assertPortraitUpload(image: PortraitImage): void {
  if (image.bytes.length === 0) {
    throw new InvalidPortraitError('empty');
  }
  if (!PORTRAIT_CONTENT_TYPES.includes(image.contentType)) {
    throw new InvalidPortraitError('type');
  }
  if (image.bytes.length > MAX_PORTRAIT_UPLOAD_BYTES) {
    throw new InvalidPortraitError('size');
  }
}
