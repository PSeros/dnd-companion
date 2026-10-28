import { describe, expect, it } from 'vitest';
import { endsConcentration } from './conditionMechanics';

describe('endsConcentration', () => {
  it.each(['incapacitated', 'paralyzed', 'petrified', 'stunned', 'unconscious'] as const)(
    '%s beendet die Konzentration',
    (condition) => {
      expect(endsConcentration(condition)).toBe(true);
    },
  );

  it('Vergiftet beendet die Konzentration nicht', () => {
    expect(endsConcentration('poisoned')).toBe(false);
  });
});
