import type { CharacterSpellsView } from '@dnd/application';
import type { DerivedSheet, Spell } from '@dnd/domain';
import { aSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { castingTimingOf, matchesSpellFilter, spellGroups } from './spellsPresenter';

const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;

const slot = (slotLevel: number, remaining: number) => ({
  pool: { kind: 'spellSlot', id: `spellSlot:${slotLevel}`, slotLevel, maximum: 3, recharges: [] },
  used: 3 - remaining,
  remaining,
});

const sheet = {
  resources: [
    slot(1, 2),
    slot(2, 0),
    { pool: { kind: 'pactMagic', id: 'pactMagic', slotLevel: 2, maximum: 1, recharges: [] }, used: 0, remaining: 1 },
  ],
} as unknown as DerivedSheet;

const entry = (spell: Spell, changes: { ready?: boolean; className?: string } = {}) => ({
  entry: {
    spell: { id: spell.id, name: spell.name, level: spell.level },
    className: changes.className ?? 'Magier',
    prepared: changes.ready ?? true,
    alwaysPrepared: false,
  },
  spell,
  ready: changes.ready ?? true,
});

const fireBolt = aSpell({ name: 'Feuerpfeil', level: 0 });
const magicMissile = aSpell({ name: 'Magisches Geschoss', level: 1 });
const detectMagic = aSpell({ name: 'Magie entdecken', level: 1, ritual: true, concentration: true });

const spells = (entries: CharacterSpellsView['entries']): CharacterSpellsView => ({
  classes: [
    {
      className: 'Magier',
      spellList: 'wizard',
      mode: 'spellbook',
      maxSpellLevel: 2,
      cantrips: { count: 1, maximum: 3 },
      spells: { count: 1, maximum: 4 },
    },
  ],
  entries,
});

describe('spellGroups', () => {
  it('Given Zauber und Plätze, When gruppiert wird, Then gibt es je Grad eine Gruppe mit ihren Plätzen', () => {
    const groups = spellGroups(spells([entry(fireBolt), entry(magicMissile)]), sheet, t);

    expect(groups.map(({ level, title, slots, rows }) => [level, title, slots, rows.length])).toEqual([
      [0, 'characters.spells.cantrips()', null, 1],
      [1, 'characters.spells.grade(1)', { poolId: 'spellSlot:1', remaining: 2, maximum: 3 }, 1],
      [2, 'characters.spells.grade(2)', { poolId: 'spellSlot:2', remaining: 0, maximum: 3 }, 0],
    ]);
  });

  it('Given einen vorbereiteten Zauber, When er gewirkt werden soll, Then stehen alle passenden Plätze zur Wahl', () => {
    const [first] = spellGroups(spells([entry(magicMissile)]), sheet, t);

    expect(first?.rows[0]?.castOptions).toEqual([
      { poolId: 'spellSlot:1', label: 'characters.spells.grade(1)', remaining: 2 },
      { poolId: 'spellSlot:2', label: 'characters.spells.grade(2)', remaining: 0 },
      { poolId: 'pactMagic', label: 'characters.spells.pactOption(characters.spells.grade(2))', remaining: 1 },
    ]);
  });

  it('Given ein Ritual, das nicht vorbereitet ist, When gefragt wird, Then geht es nur ohne Platz als Ritual', () => {
    const [first] = spellGroups(spells([entry(detectMagic, { ready: false })]), sheet, t);

    expect([first?.rows[0]?.castOptions, first?.rows[0]?.castsWithoutSlot, first?.rows[0]?.preparable]).toEqual([
      [],
      true,
      true,
    ]);
  });
});

describe('matchesSpellFilter', () => {
  const [cantrips, first] = spellGroups(spells([entry(fireBolt), entry(detectMagic)]), sheet, t);
  const fireBoltRow = cantrips?.rows[0];
  const detectMagicRow = first?.rows[0];

  it.each([
    ['all', '', [true, true]],
    ['cantrips', '', [true, false]],
    ['ritual', '', [false, true]],
    ['concentration', '', [false, true]],
    ['all', 'feuer', [true, false]],
  ] as const)('Given Filter %s und Suche „%s“, When gefiltert wird, Then passen %j', (filter, query, expected) => {
    const matches = [fireBoltRow, detectMagicRow].map(
      (row) => row !== undefined && matchesSpellFilter(row, filter, query),
    );

    expect(matches).toEqual(expected);
  });
});

describe('castingTimingOf', () => {
  it.each([
    ['1 Aktion', 'action'],
    ['1 Bonusaktion', 'bonusAction'],
    ['1 Reaktion, die du ausführst, wenn du getroffen wirst', 'reaction'],
    ['10 Minuten', 'other'],
  ] as const)('Given „%s“, When eingeordnet wird, Then ist es %s', (castingTime, expected) => {
    const timing = castingTimingOf(castingTime);

    expect(timing).toBe(expected);
  });
});
