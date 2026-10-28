import { describe, expect, it } from 'vitest';
import {
  NotEnoughResourceError,
  rechargeResources,
  remainingOf,
  type ResourcePool,
  spendResource,
} from './resourcePool';

const rage: ResourcePool = {
  kind: 'feature',
  id: 'kampfrausch',
  name: 'Kampfrausch',
  maximum: 3,
  recharges: [{ on: 'longRest', amount: 'all' }],
};

/** 2024: Göttliche Macht – eine Anwendung nach kurzer, alle nach langer Rast */
const channelDivinity: ResourcePool = {
  kind: 'feature',
  id: 'goettliche-macht',
  name: 'Göttliche Macht',
  maximum: 3,
  recharges: [
    { on: 'shortRest', amount: 1 },
    { on: 'longRest', amount: 'all' },
  ],
};

const pactSlots: ResourcePool = {
  kind: 'pactMagic',
  id: 'pact',
  slotLevel: 3,
  maximum: 2,
  recharges: [{ on: 'shortRest', amount: 'all' }],
};

describe('spendResource', () => {
  it('verbraucht Anwendungen', () => {
    const usage = spendResource(rage, {}, 1);

    expect(remainingOf(rage, usage)).toBe(2);
  });

  it('lehnt ab, wenn nicht genug Anwendungen übrig sind', () => {
    expect(() => spendResource(rage, { kampfrausch: 3 }, 1)).toThrow(NotEnoughResourceError);
  });
});

describe('rechargeResources', () => {
  it('lädt nach einer kurzen Rast nur Ressourcen mit kurzer Rast auf', () => {
    const outcome = rechargeResources([rage, pactSlots], { kampfrausch: 2, pact: 2 }, 'shortRest');

    expect(outcome.usage).toEqual({ kampfrausch: 2, pact: 0 });
  });

  it('lädt nach einer langen Rast auch Ressourcen mit kurzer Rast auf', () => {
    const outcome = rechargeResources([rage, pactSlots], { kampfrausch: 2, pact: 2 }, 'longRest');

    expect(outcome.usage).toEqual({ kampfrausch: 0, pact: 0 });
  });

  it('gibt nach einer kurzen Rast nur die angegebene Menge zurück', () => {
    const outcome = rechargeResources([channelDivinity], { 'goettliche-macht': 3 }, 'shortRest');

    expect(outcome.restored).toEqual([{ poolId: 'goettliche-macht', amount: 1 }]);
  });

  it('meldet unverbrauchte Ressourcen nicht als aufgeladen', () => {
    const outcome = rechargeResources([rage], {}, 'longRest');

    expect(outcome.restored).toEqual([]);
  });

  it('lädt zum Morgengrauen nur Ressourcen mit Morgengrauen auf', () => {
    const wand: ResourcePool = {
      kind: 'feature',
      id: 'stab',
      name: 'Stab',
      maximum: 7,
      recharges: [{ on: 'dawn', amount: 4 }],
    };

    const outcome = rechargeResources([wand, rage], { stab: 6, kampfrausch: 1 }, 'dawn');

    expect(outcome.usage).toEqual({ stab: 2, kampfrausch: 1 });
  });
});
