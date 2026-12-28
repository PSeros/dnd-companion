import { describe, expect, it } from 'vitest';
import type { Character } from '../character/character';
import { freshCharacterState } from '../character/characterState';
import type { Monster } from '../compendium/monster';
import type { Companion } from '../companion/companion';
import { addEffect } from './effectHolder';
import type { Effect } from './effect';
import {
  deliverEffects,
  effectTargetIds,
  endConcentrationOn,
  endEffectsWithoutTemporaryHitPoints,
  grantTemporaryHitPointsTo,
  healTargets,
  partyAfterTime,
  removeConditionsFrom,
  summonCreature,
  updateEffectHolders,
} from './partyEffects';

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

  it('Given dieselbe Wirkung desselben Wirkers liegt schon an, When sie neu geliefert wird, Then ersetzt sie die alte', () => {
    const armor = { ...blessing, name: 'Magierrüstung', casterName: 'Elaria' };
    const character = aCharacter();
    const armored = { ...character, state: { ...character.state, effects: [{ ...armor, id: 'alt' }] } };

    const result = deliverEffects(armored, { ...delivery('elaria'), effects: [armor] }, NOW);

    expect(result.state.effects.map(({ id }) => id)).not.toContain('alt');
  });

  it('Given dieselbe Wirkung eines anderen Wirkers liegt an, When sie geliefert wird, Then bleiben beide', () => {
    const fromMarik = { ...blessing, id: 'marik', casterName: 'Marik' };
    const character = aCharacter();
    const blessed = { ...character, state: { ...character.state, effects: [fromMarik] } };

    const result = deliverEffects(
      blessed,
      { ...delivery('elaria'), effects: [{ ...blessing, casterName: 'Elaria' }] },
      NOW,
    );

    expect(result.state.effects).toHaveLength(2);
  });
});

describe('effectTargetIds', () => {
  it('Given zwei Helden mit Wesen, Then sind alle Ziele', () => {
    const party = [aCharacter({ companions: [aWolf('wolf')] }), aCharacter({ id: 'marik' })];

    expect(effectTargetIds(party)).toEqual(['elaria', 'wolf', 'marik']);
  });
});

describe('endConcentrationOn', () => {
  const bound = { ...anEffect('segnen'), concentrationOf: 'elaria' };
  const summoned = { ...aWolf('wolf'), concentrationOf: 'elaria' } as Companion;

  it('Given ein durch Konzentration gerufenes Wesen, When sie endet, Then verschwindet es', () => {
    const character = aCharacter({ companions: [summoned, aWolf('treu')] });

    const result = endConcentrationOn(character, 'elaria', NOW);

    expect(result.companions.map(({ id }) => id)).toEqual(['treu']);
  });

  it('Given eine gebundene Wirkung auf einem Wesen, When die Konzentration endet, Then bleibt es ohne Wirkung', () => {
    const character = aCharacter({ companions: [aWolf('treu', [bound])] });

    const result = endConcentrationOn(character, 'elaria', NOW);

    expect(result.companions.map(({ effects }) => effects)).toEqual([[]]);
  });

  it('Given nichts hängt an dieser Konzentration, When sie endet, Then bleibt es dasselbe Objekt', () => {
    const character = aCharacter({ companions: [aWolf('treu')] });

    expect(endConcentrationOn(character, 'elaria', NOW)).toBe(character);
  });
});

describe('healTargets', () => {
  const wounded = (companions: readonly Companion[] = []): Character => {
    const character = aCharacter({ companions });
    return { ...character, state: { ...character.state, hitPoints: 5 } };
  };
  const hurtWolf = {
    ...aWolf('wolf'),
    hitPoints: { current: 2, maximum: 10, temporary: 0 },
  } as Companion;

  it('Given der Charakter ist Ziel, When geheilt wird, Then steigen seine TP bis zum Maximum', () => {
    const result = healTargets(wounded(), { targetIds: ['elaria'], amount: 30, maximum: 20 }, NOW);

    expect(result.state.hitPoints).toBe(20);
  });

  it('Given sein Wesen ist Ziel, When geheilt wird, Then steigen nur dessen TP', () => {
    const result = healTargets(wounded([hurtWolf]), { targetIds: ['wolf'], amount: 3, maximum: 20 }, NOW);

    expect([result.state.hitPoints, result.companions[0]?.hitPoints.current]).toEqual([5, 5]);
  });

  it.each([
    [30, 10],
    [3, 8],
  ])('Given 5 von 20 TP und Heilung bis zur Hälfte, When %i geheilt werden, Then sind es %i', (amount, expected) => {
    const result = healTargets(wounded(), { targetIds: ['elaria'], amount, maximum: 20, upToHalf: true }, NOW);

    expect(result.state.hitPoints).toBe(expected);
  });

  it('Given schon mehr als die Hälfte, When bis zur Hälfte geheilt wird, Then bleibt es dasselbe Objekt', () => {
    const character = wounded();

    expect(healTargets(character, { targetIds: ['elaria'], amount: 3, maximum: 8, upToHalf: true }, NOW)).toBe(
      character,
    );
  });

  it('Given ein Wesen mit 2 von 10 TP, When bis zur Hälfte geheilt wird, Then sind es 5', () => {
    const healing = { targetIds: ['wolf'], amount: 9, maximum: 20, upToHalf: true } as const;

    expect(healTargets(wounded([hurtWolf]), healing, NOW).companions[0]?.hitPoints.current).toBe(5);
  });

  it('Given kein Ziel dabei, When geheilt wird, Then bleibt es dasselbe Objekt', () => {
    const character = wounded();

    expect(healTargets(character, { targetIds: ['marik'], amount: 3, maximum: 20 }, NOW)).toBe(character);
  });
});

describe('grantTemporaryHitPointsTo', () => {
  const wolf = { ...aWolf('wolf'), hitPoints: { current: 2, maximum: 10, temporary: 0 } } as Companion;

  it('Given Charakter und Wesen sind Ziele, When temporäre TP kommen, Then haben beide sie', () => {
    const character = aCharacter({ companions: [wolf] });

    const result = grantTemporaryHitPointsTo(character, { targetIds: ['elaria', 'wolf'], amount: 4 }, NOW);

    expect([result.state.temporaryHitPoints, result.companions[0]?.hitPoints.temporary]).toEqual([4, 4]);
  });

  it('Given kein Ziel dabei, When temporäre TP kommen, Then bleibt es dasselbe Objekt', () => {
    const character = aCharacter();

    expect(grantTemporaryHitPointsTo(character, { targetIds: ['marik'], amount: 4 }, NOW)).toBe(character);
  });
});

describe('summonCreature', () => {
  const owl = { id: '2014:eule', name: 'Eule', hitPoints: 1 } as Monster;
  const summoner = (changes: { companions?: readonly Companion[] } = {}): Character =>
    ({ ...aCharacter(changes), favoriteCreatureIds: [] }) as unknown as Character;

  it('Given eine Kreatur, When sie gerufen wird, Then steht sie da und ist Favorit', () => {
    const result = summonCreature(
      summoner(),
      { creature: owl, ids: ['e1'], concentrationOf: null, summonedBy: 'finden', exclusive: false },
      NOW,
    );

    expect([result.companions.map(({ name }) => name), result.favoriteCreatureIds]).toEqual([['Eule'], ['2014:eule']]);
  });

  it('Given ein Konzentrationszauber, When gerufen wird, Then hängt das Wesen an der Konzentration', () => {
    const result = summonCreature(
      summoner(),
      { creature: owl, ids: ['e1'], concentrationOf: 'elaria', summonedBy: 'finden', exclusive: false },
      NOW,
    );

    expect(result.companions[0]?.concentrationOf).toBe('elaria');
  });

  it('Given ein ausschließender Zauber, When er neu wirkt, Then ersetzt das Neue nur seine eigenen Wesen', () => {
    const cat = { id: '2014:katze', name: 'Katze', hitPoints: 1 } as Monster;
    const summon = { concentrationOf: null, summonedBy: 'finden', exclusive: true };
    const first = summonCreature(summoner(), { ...summon, creature: owl, ids: ['e1'] }, NOW);
    const withOther = summonCreature(first, { ...summon, creature: cat, ids: ['k1'], summonedBy: 'rufen' }, NOW);

    const result = summonCreature(withOther, { ...summon, creature: cat, ids: ['k2'] }, NOW);

    expect(result.companions.map(({ id }) => id)).toEqual(['k1']);
  });

  it('Given die Kreatur ist schon da, When sie noch einmal gerufen wird, Then kommt keine zweite', () => {
    const first = summonCreature(
      summoner(),
      { creature: owl, ids: ['e1'], concentrationOf: null, summonedBy: 'finden', exclusive: false },
      NOW,
    );

    const result = summonCreature(
      first,
      { creature: owl, ids: ['e2'], concentrationOf: null, summonedBy: 'finden', exclusive: false },
      NOW,
    );

    expect(result.companions.map(({ id }) => id)).toEqual(['e1']);
  });
});

describe('removeConditionsFrom', () => {
  const poisoned: Effect = { ...anEffect('gift'), source: 'condition', condition: 'poisoned' };
  const blinded: Effect = { ...anEffect('blind'), source: 'condition', condition: 'blinded' };

  it('Given ein vergiftetes und geblendetes Ziel, When Vergiftet endet, Then bleibt nur Geblendet', () => {
    const character = aCharacter();
    const affected = { ...character, state: { ...character.state, effects: [poisoned, blinded] } };

    const result = removeConditionsFrom(affected, { targetIds: ['elaria'], conditions: ['poisoned'] }, NOW);

    expect(result.state.effects).toEqual([blinded]);
  });

  it('Given ein vergiftetes Wesen als Ziel, When Vergiftet endet, Then ist es geheilt', () => {
    const character = aCharacter({ companions: [aWolf('wolf', [poisoned])] });

    const result = removeConditionsFrom(character, { targetIds: ['wolf'], conditions: ['poisoned'] }, NOW);

    expect(result.companions[0]?.effects).toEqual([]);
  });

  it('Given das Ziel hat keinen der Zustände, Then bleibt es dasselbe Objekt', () => {
    const character = aCharacter();

    const result = removeConditionsFrom(character, { targetIds: ['elaria'], conditions: ['poisoned'] }, NOW);

    expect(result).toBe(character);
  });
});

describe('endEffectsWithoutTemporaryHitPoints', () => {
  const armor: Effect = { ...anEffect('agathys'), endsWithTemporaryHitPoints: true };

  it('Given die temporären TP sind verbraucht, Then endet die gebundene Wirkung', () => {
    const character = aCharacter();
    const armored = { ...character, state: { ...character.state, temporaryHitPoints: 0, effects: [armor] } };

    expect(endEffectsWithoutTemporaryHitPoints(armored, NOW).state.effects).toEqual([]);
  });

  it('Given noch temporäre TP, Then bleibt es dasselbe Objekt', () => {
    const character = aCharacter();
    const armored = { ...character, state: { ...character.state, temporaryHitPoints: 4, effects: [armor] } };

    expect(endEffectsWithoutTemporaryHitPoints(armored, NOW)).toBe(armored);
  });

  it('Given ein Wesen ohne temporäre TP trägt die Wirkung, Then endet sie dort', () => {
    const wolf = { ...aWolf('wolf', [armor]), hitPoints: { current: 5, maximum: 11, temporary: 0 } } as Companion;

    const result = endEffectsWithoutTemporaryHitPoints(aCharacter({ companions: [wolf] }), NOW);

    expect(result.companions[0]?.effects).toEqual([]);
  });
});

describe('partyAfterTime', () => {
  const lasting = (id: string, rounds: number): Effect => ({
    ...anEffect(id),
    duration: { kind: 'rounds', remaining: rounds, total: rounds, tickOn: 'startOfTurn', anchorId: 'elaria' },
  });
  const concentrating = (character: Character, spell: string): Character => ({
    ...character,
    state: { ...character.state, concentratingOn: spell },
  });

  it('Given Segnen mit noch 10 Runden, When 1 Minute vergeht, Then ist es vorbei', () => {
    const character = aCharacter();
    const blessed = { ...character, state: addEffect(character.state, lasting('segnen', 10)) };

    const [result] = partyAfterTime([blessed], { rounds: 10, now: NOW });

    expect(result?.state.effects).toEqual([]);
  });

  it('Given eine Wirkung mit noch 1 Stunde, When 10 Minuten vergehen, Then bleiben 500 Runden', () => {
    const character = aCharacter();
    const shielded = { ...character, state: addEffect(character.state, lasting('schild', 600)) };

    const [result] = partyAfterTime([shielded], { rounds: 100, now: NOW });

    expect(result?.state.effects[0]?.duration).toEqual({
      kind: 'rounds',
      remaining: 500,
      total: 600,
      tickOn: 'startOfTurn',
      anchorId: 'elaria',
    });
  });

  it('Given ein Wolf hängt an Elarias Konzentration auf Segnen, When Segnen bei Borin abläuft, Then endet beides', () => {
    const elaria = concentrating(
      aCharacter({ companions: [{ ...aWolf('wolf'), concentrationOf: 'elaria' }] }),
      'Segnen',
    );
    const borin = aCharacter({ id: 'borin' });
    const blessedBorin = {
      ...borin,
      state: addEffect(borin.state, { ...lasting('segnen', 10), concentrationOf: 'elaria' }),
    };

    const result = partyAfterTime([elaria, blessedBorin], { rounds: 10, now: NOW });

    expect(
      result.map((hero) => [hero.state.concentratingOn, hero.companions.length, hero.state.effects.length]),
    ).toEqual([
      [null, 0, 0],
      [null, 0, 0],
    ]);
  });

  it('Given niemand trägt eine Wirkung mit Runden, When Zeit vergeht, Then bleibt jeder Held dasselbe Objekt', () => {
    const character = concentrating(aCharacter(), 'Tiere beschwören');

    const [result] = partyAfterTime([character], { rounds: 600, now: NOW });

    expect(result).toBe(character);
  });
});
