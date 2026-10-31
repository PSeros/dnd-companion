import { describe, expect, it } from 'vitest';
import { parseTypeLine } from './typeLine';

describe('parseTypeLine', () => {
  it('liest Größe, Typ und Gesinnung', () => {
    expect(parseTypeLine('Große Aberration, rechtschaffen böse')).toEqual({
      typeText: 'Große Aberration',
      sizes: ['large'],
      type: 'aberration',
      tags: [],
      swarmOf: null,
      alignment: 'rechtschaffen böse',
    });
  });

  it('liest Schlagwörter mit Komma in der Klammer', () => {
    expect(parseTypeLine('Mittelgroßer Humanoide (Mensch, Gestaltwandler), rechtschaffen böse')).toMatchObject({
      type: 'humanoid',
      tags: ['Mensch', 'Gestaltwandler'],
      alignment: 'rechtschaffen böse',
    });
  });

  it('liest zwei mögliche Größen', () => {
    expect(parseTypeLine('Kleiner oder mittelgroßer Humanoide, neutral')?.sizes).toEqual(['small', 'medium']);
  });

  it('liest die Größe der Kreaturen eines Schwarms', () => {
    expect(parseTypeLine('Mittelgroßer Schwarm winziger Tiere, gesinnungslos')).toMatchObject({
      sizes: ['medium'],
      type: 'beast',
      swarmOf: 'tiny',
    });
  });

  it('unterscheidet „Riese“ von der Größe „Riesiger“', () => {
    expect(parseTypeLine('Riesiger Riese, neutral böse')).toMatchObject({ sizes: ['huge'], type: 'giant' });
  });

  it('liest celestische Wesen', () => {
    expect(parseTypeLine('Großes celestisches Wesen (Engel), rechtschaffen gut')).toMatchObject({
      type: 'celestial',
      tags: ['Engel'],
    });
  });

  it('gibt null zurück, wenn die Gesinnung fehlt', () => {
    expect(parseTypeLine('Gigantisch 6 m x 6 m (oder mehr) Kraken')).toBeNull();
  });
});
