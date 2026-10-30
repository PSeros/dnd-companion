import { describe, expect, it } from 'vitest';
import { profileTeaser } from './heroPresenter';

describe('profileTeaser', () => {
  it('Given ein Profil mit Überschrift, Fettdruck und Liste, When die Karte es anreißt, Then bleibt nur der Text', () => {
    const teaser = profileTeaser(
      'Halbling mit **großem** Hut.\n\n## Eigenheiten\n- zählt Schritte\n- [singt](https://x.de)',
    );

    expect(teaser).toBe('Halbling mit großem Hut. Eigenheiten zählt Schritte singt');
  });

  it('Given ein langes Profil, When die Karte es anreißt, Then endet es nach 220 Zeichen mit Auslassung', () => {
    const teaser = profileTeaser('a'.repeat(300));

    expect(teaser).toBe(`${'a'.repeat(220)} …`);
  });
});
