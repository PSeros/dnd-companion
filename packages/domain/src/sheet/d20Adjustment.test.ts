import { describe, expect, it } from 'vitest';
import type { EffectChange } from '../effects/effectChange';
import { d20AdjustmentFor } from './d20Adjustment';

describe('d20AdjustmentFor', () => {
  const ram: EffectChange = {
    kind: 'd20Bonus',
    scope: { test: 'abilityCheck', ability: 'strength', against: 'breakingDoors' },
    amount: 4,
  };

  it('Given +4 nur beim Türen-Aufbrechen, When ein Stärkewurf geprüft wird, Then steht der Bonus als Hinweis da', () => {
    const adjustment = d20AdjustmentFor([ram], { test: 'abilityCheck', ability: 'strength' });

    expect([adjustment.bonus, adjustment.conditional]).toEqual([0, [{ bonus: 4, against: 'breakingDoors' }]]);
  });
});
