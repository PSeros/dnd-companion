import { describe, expect, it } from 'vitest';
import { freshCharacterState } from '../character/characterState';
import { changeExhaustion } from './exhaustion';

const exhausted = (exhaustion: number) => ({ ...freshCharacterState(20), exhaustion });

describe('changeExhaustion', () => {
  it('Given Stufe 1, When zwei Stufen dazukommen, Then ist es Stufe 3', () => {
    const state = changeExhaustion(exhausted(1), 2);

    expect(state.exhaustion).toBe(3);
  });

  it('Given Stufe 2, When eine Stufe weggeht, Then ist es Stufe 1', () => {
    const state = changeExhaustion(exhausted(2), -1);

    expect(state.exhaustion).toBe(1);
  });

  it('Given Stufe 5, When zwei Stufen dazukommen, Then bleibt es bei Stufe 6', () => {
    const state = changeExhaustion(exhausted(5), 2);

    expect(state.exhaustion).toBe(6);
  });

  it('Given Stufe 1, When zwei Stufen weggehen, Then ist es Stufe 0', () => {
    const state = changeExhaustion(exhausted(1), -2);

    expect(state.exhaustion).toBe(0);
  });

  it('Given keine Erschöpfung, When eine Stufe weggeht, Then bleibt der Spielstand derselbe', () => {
    const before = exhausted(0);

    const after = changeExhaustion(before, -1);

    expect(after).toBe(before);
  });
});
