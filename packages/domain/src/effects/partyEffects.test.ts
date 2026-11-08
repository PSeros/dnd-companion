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
  grantTemporaryHitPointsTo,
  healTargets,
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
