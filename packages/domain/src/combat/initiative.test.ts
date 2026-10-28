import { describe, expect, it } from 'vitest';
import { FIRST_TURN, initiativeOrder, nextTurn } from './initiative';

describe('initiativeOrder', () => {
  it('sortiert absteigend nach Initiative und bei Gleichstand nach Geschicklichkeit', () => {
    const order = initiativeOrder([
      { id: 'goblin', initiative: 12, dexterity: 14 },
      { id: 'marik', initiative: 17, dexterity: 12 },
      { id: 'lyra', initiative: 12, dexterity: 16 },
    ]);

    expect(order.map((entry) => entry.id)).toEqual(['marik', 'lyra', 'goblin']);
  });

  it('behält bei vollem Gleichstand die Eingabereihenfolge', () => {
    const order = initiativeOrder([
      { id: 'a', initiative: 10, dexterity: 10 },
      { id: 'b', initiative: 10, dexterity: 10 },
    ]);

    expect(order.map((entry) => entry.id)).toEqual(['a', 'b']);
  });
});

describe('nextTurn', () => {
  it('geht zum nächsten Kampfteilnehmer', () => {
    expect(nextTurn(FIRST_TURN, 3)).toEqual({ round: 1, turnIndex: 1 });
  });

  it('beginnt nach dem letzten Kampfteilnehmer eine neue Runde', () => {
    expect(nextTurn({ round: 1, turnIndex: 2 }, 3)).toEqual({ round: 2, turnIndex: 0 });
  });
});
