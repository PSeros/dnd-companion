import { describe, expect, it } from 'vitest';
import { paragraphsOf, plainLine, runInOf } from './paragraphs';

describe('paragraphsOf', () => {
  it('trennt an Leerzeilen', () => {
    expect(paragraphsOf(['a', 'b', '', '', 'c'])).toEqual([['a', 'b'], ['c']]);
  });
});

describe('runInOf', () => {
  it('liest fett gesetzte Einleitungen', () => {
    expect(runInOf('**Dunkelsicht:** Du kannst sehen.')).toEqual({ label: 'Dunkelsicht', rest: 'Du kannst sehen.' });
  });

  it('erkennt Zeilen ohne Einleitung', () => {
    expect(runInOf('Du kannst sehen.')).toBeNull();
  });
});

describe('plainLine', () => {
  it('entfernt Markierungen', () => {
    expect(plainLine('###### **Zaubertricks (0. Grad)**')).toBe('Zaubertricks (0. Grad)');
  });
});
