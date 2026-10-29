/**
 * Der Server schneidet Bilder ohnehin auf 600 × 800 zu. Hochgeladen wird deshalb höchstens das Doppelte – so bleiben
 * auch große Handyfotos unter der Anfragegrenze des Hostings (Vercel: 4,5 MB).
 */
const MAX_EDGE = 1600;
const JPEG_QUALITY = 0.9;

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** Verkleinert proportional, bis die längere Kante höchstens `maxEdge` misst; kleinere Bilder bleiben, wie sie sind. */
export function fitWithin(size: Size, maxEdge: number): Size {
  const scale = Math.min(1, maxEdge / Math.max(size.width, size.height));
  return { width: Math.round(size.width * scale), height: Math.round(size.height * scale) };
}

/**
 * Liefert das Bild in Upload-Größe. Was der Browser nicht dekodieren kann, geht unverändert hoch; der Server meldet
 * dann, was mit der Datei nicht stimmt.
 */
export async function shrinkForUpload(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (bitmap === null) {
    return file;
  }
  try {
    const target = fitWithin(bitmap, MAX_EDGE);
    if (target.width === bitmap.width && target.height === bitmap.height) {
      return file;
    }
    return await redraw(bitmap, target, file);
  } finally {
    bitmap.close();
  }
}

/** PNG bleibt PNG (Transparenz), alles andere wird JPEG – das versteht jeder Browser beim Kodieren. */
async function redraw(bitmap: ImageBitmap, target: Size, original: File): Promise<File> {
  const canvas = new OffscreenCanvas(target.width, target.height);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, target.width, target.height);
  const type = original.type === 'image/png' ? 'image/png' : 'image/jpeg';
  const blob = await canvas.convertToBlob({ type, quality: JPEG_QUALITY });
  return new File([blob], original.name, { type: blob.type });
}
