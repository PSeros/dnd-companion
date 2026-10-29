import { describe, expect, it } from 'vitest';
import { assertPortraitUpload, InvalidPortraitError, MAX_PORTRAIT_UPLOAD_BYTES } from './characterPortrait';

describe('assertPortraitUpload', () => {
  it.each([
    ['ein GIF', { bytes: new Uint8Array([1]), contentType: 'image/gif' }],
    ['eine leere Datei', { bytes: new Uint8Array([]), contentType: 'image/png' }],
    ['eine zu große Datei', { bytes: new Uint8Array(MAX_PORTRAIT_UPLOAD_BYTES + 1), contentType: 'image/jpeg' }],
  ])('Given %s, When hochgeladen wird, Then wird es abgelehnt', (_, image) => {
    expect(() => assertPortraitUpload(image)).toThrow(InvalidPortraitError);
  });

  it('Given ein kleines WebP, When hochgeladen wird, Then ist es in Ordnung', () => {
    expect(() => assertPortraitUpload({ bytes: new Uint8Array([1, 2, 3]), contentType: 'image/webp' })).not.toThrow();
  });
});
