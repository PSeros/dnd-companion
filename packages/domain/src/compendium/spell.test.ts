import { describe, expect, it } from 'vitest';
import { parseSpellComponents } from './spell';

describe('parseSpellComponents', () => {
  it('liest verbale, Gesten- und Materialkomponente samt Beschreibung', () => {
    expect(parseSpellComponents('V, G, M (eine Prise Schwefel)')).toEqual({
      verbal: true,
      somatic: true,
      material: 'eine Prise Schwefel',
    });
  });

  it('kennt Zauber ohne Materialkomponente', () => {
    expect(parseSpellComponents('V')).toEqual({ verbal: true, somatic: false, material: null });
  });
});
