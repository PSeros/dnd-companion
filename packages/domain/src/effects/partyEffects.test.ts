import { describe, expect, it } from 'vitest';
import type { Character } from '../character/character';
import { freshCharacterState } from '../character/characterState';
import type { Companion } from '../companion/companion';
import { addEffect } from './effectHolder';
import type { Effect } from './effect';
import { deliverEffects, effectTargetIds, updateEffectHolders } from './partyEffects';

const THEN = new Date('2026-01-01');
const NOW = new Date('2026-02-02');

const anEffect = (id: string): Effect => ({
  id,
  name: id,
  source: 'spell',
  changes: [],
  duration: { kind: 'untilRemoved' },
});

const aWolf = (id: string, effects: readonly Effect[] = []): Companion =>
  ({ id, name: 'Wolf', effects }) as unknown as Companion;

const aCharacter = (changes: { id?: string; companions?: readonly Companion[] } = {}): Character =>
  ({
    id: 'elaria',
    state: freshCharacterState(20),
    companions: [],
    updatedAt: THEN,
    ...changes,
  }) as unknown as Character;

const blessing = { name: 'Segnen', source: 'spell', changes: [], duration: { kind: 'untilRemoved' } } as const;

describe('updateEffectHolders', () => {
  it('Given ein Charakter mit Wesen, When die Änderung läuft, Then trifft sie beide', () => {
    const character = aCharacter({ companions: [aWolf('wolf')] });

    const result = updateEffectHolders(character, (holder) => addEffect(holder, anEffect('segnen')), NOW);

    expect([result.state.effects.length, result.companions[0]?.effects.length, result.updatedAt]).toEqual([1, 1, NOW]);
  });

  it('Given nichts ändert sich, When die Änderung läuft, Then bleibt es dasselbe Objekt', () => {
    const character = aCharacter({ companions: [aWolf('wolf')] });

    expect(updateEffectHolders(character, (holder) => holder, NOW)).toBe(character);
  });
});

describe('deliverEffects', () => {
  let next = 0;
  const delivery = (...targetIds: string[]) => ({
    targetIds,
    effects: [blessing],
    nextId: () => {
      next += 1;
      return `e${next}`;
    },
  });

  it('Given der Charakter ist Ziel, When geliefert wird, Then trägt er die Wirkung', () => {
    const result = deliverEffects(aCharacter(), delivery('elaria'), NOW);

    expect(result.state.effects.map(({ name }) => name)).toEqual(['Segnen']);
  });

  it('Given nur sein Wesen ist Ziel, When geliefert wird, Then trägt nur das Wesen die Wirkung', () => {
    const character = aCharacter({ companions: [aWolf('wolf'), aWolf('wolf2')] });

    const result = deliverEffects(character, delivery('wolf'), NOW);

    expect([
      result.state.effects.length,
      result.companions[0]?.effects.length,
      result.companions[1]?.effects.length,
    ]).toEqual([0, 1, 0]);
  });

  it('Given Charakter und Wesen sind Ziele, When geliefert wird, Then hat jede Wirkung ihre eigene Kennung', () => {
    const character = aCharacter({ companions: [aWolf('wolf')] });

    const result = deliverEffects(character, delivery('elaria', 'wolf'), NOW);

    expect(result.state.effects[0]?.id).not.toBe(result.companions[0]?.effects[0]?.id);
  });

  it('Given kein Ziel dabei, When geliefert wird, Then bleibt es dasselbe Objekt', () => {
    const character = aCharacter({ companions: [aWolf('wolf')] });

    expect(deliverEffects(character, delivery('marik'), NOW)).toBe(character);
  });
});

describe('effectTargetIds', () => {
  it('Given zwei Helden mit Wesen, Then sind alle Ziele', () => {
    const party = [aCharacter({ companions: [aWolf('wolf')] }), aCharacter({ id: 'marik' })];

    expect(effectTargetIds(party)).toEqual(['elaria', 'wolf', 'marik']);
  });
});
