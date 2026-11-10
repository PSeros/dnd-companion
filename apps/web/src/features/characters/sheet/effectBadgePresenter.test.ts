import type { Effect } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { conditionOptions, effectBadges, effectsFromOthers } from './effectBadgePresenter';

const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;

const anEffect = (changes: Partial<Effect> = {}): Effect => ({
  id: 'e1',
  name: 'Segnen',
  source: 'spell',
  changes: [],
  duration: { kind: 'untilRemoved' },
  ...changes,
});

const eightOfTen = { kind: 'rounds', remaining: 8, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' } as const;

describe('conditionOptions', () => {
  const poisoned = anEffect({ name: 'poisoned', source: 'condition', condition: 'poisoned' });

  it('Given Vergiftet liegt an, When das Menü aufgeht, Then steht es nicht mehr zur Wahl', () => {
    const offered = conditionOptions([poisoned], t).map(({ condition }) => condition);

    expect(offered).not.toContain('poisoned');
  });

  it('Given die Namen der Zustände, When das Menü aufgeht, Then stehen sie alphabetisch', () => {
    const named = (key: string) => (key.endsWith('blinded') ? 'Zuletzt' : 'Anfang');

    expect(conditionOptions([], named).at(-1)).toEqual({ condition: 'blinded', name: 'Zuletzt' });
  });
});

describe('effectBadges', () => {
  it('Given eine Wirkung mit Runden, Then zeigt der Ring den Rest und die Dauer steht dabei', () => {
    const [badge] = effectBadges({ effects: [anEffect({ duration: eightOfTen })], dying: null }, t);

    expect([badge?.ring, badge?.duration]).toEqual([
      'conic-gradient(var(--primary) 0 80%, var(--border) 80% 100%)',
      'characters.effects.rounds(8|10)',
    ]);
  });

  it('Given eine Wirkung ohne Runden, Then gibt es keinen Ring', () => {
    const [badge] = effectBadges({ effects: [anEffect()], dying: null }, t);

    expect([badge?.ring, badge?.duration]).toEqual([null, 'characters.sheet.duration.untilRemoved()']);
  });

  it('Given ein Zustand, Then ist das Zeichen rot, trägt sein eigenes Symbol und den übersetzten Namen', () => {
    const [badge] = effectBadges(
      { effects: [anEffect({ name: 'poisoned', source: 'condition', condition: 'poisoned' })], dying: null },
      t,
    );

    expect([badge?.tone, badge?.icon, badge?.name]).toEqual([
      'condition',
      'poisoned',
      'characters.sheet.conditionNames.poisoned()',
    ]);
  });

  it('Given Unsichtbarkeit legt den Zustand, Then trägt das Zeichen den Zaubernamen und nennt den Zustand als Zeile', () => {
    const effect = anEffect({ name: 'Unsichtbarkeit', condition: 'invisible' });

    const [badge] = effectBadges({ effects: [effect], dying: null }, t);

    expect([badge?.name, badge?.icon, badge?.lines]).toEqual([
      'Unsichtbarkeit',
      'invisible',
      ['characters.sheet.conditionNames.invisible()'],
    ]);
  });

  it('Given eine Wirkung an temporären TP, Then nennt das Zeichen das als Dauer', () => {
    const [badge] = effectBadges({ effects: [anEffect({ endsWithTemporaryHitPoints: true })], dying: null }, t);

    expect(badge?.duration).toBe('characters.sheet.duration.whileTemporaryHitPoints()');
  });

  it('Given Wirker und Konzentration, Then stehen sie im Zeichen', () => {
    const effect = anEffect({ casterName: 'Elaria', concentrationOf: 'elaria' });

    const [badge] = effectBadges({ effects: [effect], dying: null }, t);

    expect([badge?.casterName, badge?.concentration]).toEqual(['Elaria', true]);
  });

  it('Given Änderungen, Then steht jede als eigene Zeile im Klartext', () => {
    const effect = anEffect({ changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }] });

    const [badge] = effectBadges({ effects: [effect], dying: null }, t);

    expect(badge?.lines).toEqual(['itemEditor.effects.statOperations.add(itemEditor.effects.stats.armorClass()|+2)']);
  });

  it('Given ein sterbender Charakter, Then ist er bewusstlos und das lässt sich nicht beenden', () => {
    const [badge] = effectBadges({ effects: [], dying: 'dying' }, t);

    expect([badge?.icon, badge?.effectId, badge?.duration]).toEqual(['unconscious', null, null]);
  });

  it('Given ein toter Charakter, Then gibt es kein Zeichen für Bewusstlos', () => {
    expect(effectBadges({ effects: [], dying: 'dead' }, t)).toEqual([]);
  });

  it('Given ein gesetzter Zustand Bewusstlos, Then erscheint er bei 0 TP nicht doppelt', () => {
    const effect = anEffect({ source: 'condition', condition: 'unconscious' });

    expect(effectBadges({ effects: [effect], dying: 'dying' }, t)).toHaveLength(1);
  });
});

describe('effectsFromOthers', () => {
  it('Given eine Wirkung eines Kameraden, Then wird sie angekündigt', () => {
    const effect = anEffect({ casterName: 'Elaria' });

    expect(effectsFromOthers([effect], 'Marik')).toEqual([effect]);
  });

  it('Given eine eigene Wirkung, Then wird sie nicht angekündigt', () => {
    expect(effectsFromOthers([anEffect({ casterName: 'Marik' })], 'Marik')).toEqual([]);
  });

  it('Given eine Wirkung ohne Wirker, Then wird sie nicht angekündigt', () => {
    expect(effectsFromOthers([anEffect()], 'Marik')).toEqual([]);
  });
});
