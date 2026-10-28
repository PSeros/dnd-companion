import { describe, expect, it } from 'vitest';
import { damageAfterDefenses, NO_DAMAGE_DEFENSES } from './damage';

describe('damageAfterDefenses', () => {
  it('lässt Schaden ohne Abwehr unverändert', () => {
    expect(damageAfterDefenses(9, 'fire', NO_DAMAGE_DEFENSES)).toBe(9);
  });

  it('halbiert bei Resistenz und rundet ab', () => {
    expect(damageAfterDefenses(9, 'fire', { ...NO_DAMAGE_DEFENSES, resistance: ['fire'] })).toBe(4);
  });

  it('verdoppelt bei Anfälligkeit', () => {
    expect(damageAfterDefenses(9, 'cold', { ...NO_DAMAGE_DEFENSES, vulnerability: ['cold'] })).toBe(18);
  });

  it('wendet erst Resistenz, dann Anfälligkeit an', () => {
    const defenses = { ...NO_DAMAGE_DEFENSES, resistance: ['fire'], vulnerability: ['fire'] } as const;

    expect(damageAfterDefenses(9, 'fire', defenses)).toBe(8);
  });

  it('verhindert bei Immunität jeden Schaden', () => {
    expect(damageAfterDefenses(9, 'poison', { ...NO_DAMAGE_DEFENSES, immunity: ['poison'] })).toBe(0);
  });

  it('wirkt bei Resistenz gegen alles auf jede Schadensart', () => {
    expect(damageAfterDefenses(10, 'psychic', { ...NO_DAMAGE_DEFENSES, resistance: ['all'] })).toBe(5);
  });

  it('ignoriert Abwehr gegen andere Schadensarten', () => {
    expect(damageAfterDefenses(9, 'acid', { ...NO_DAMAGE_DEFENSES, resistance: ['fire'] })).toBe(9);
  });
});
