import { describe, expect, it } from 'vitest';
import { healthRing, profileTeaser } from './heroPresenter';

describe('healthRing', () => {
  it('Given genaue TP, Then zeigt der Ring den Anteil', () => {
    expect(healthRing({ kind: 'exact', current: 5, maximum: 10 })).toContain('var(--hp-mid) 0 50%');
  });

  it('Given nur der Zustand, Then ist der Ring voll in dessen Farbe', () => {
    expect(healthRing({ kind: 'status', status: 'critical' })).toContain('var(--hp-low) 0 100%');
  });

  it('Given nichts sichtbar, Then ist der Ring neutral', () => {
    expect(healthRing({ kind: 'hidden' })).toContain('var(--border) 0 0%');
  });
});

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
