import type { CharacterSpellsView } from '@dnd/application';
import { asCharacterId, type DerivedSheet, NO_ENTRY_MECHANICS, type Spell } from '@dnd/domain';
import { aSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  castingTimingOf,
  comradeTargets,
  endsConcentration,
  matchesSpellFilter,
  ownCastTargets,
  spellGroups,
} from './spellsPresenter';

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
      { poolId: 'spellSlot:1', label: 'characters.spells.grade(1)', remaining: 2, slotLevel: 1 },
      { poolId: 'spellSlot:2', label: 'characters.spells.grade(2)', remaining: 0, slotLevel: 2 },
      {
        poolId: 'pactMagic',
        label: 'characters.spells.pactOption(characters.spells.grade(2))',
        remaining: 1,
        slotLevel: 2,
      },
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

describe('Wirken mit Dialog', () => {
  const mechanics = {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'effect',
        targets: { allies: 3, perSlotAbove: 1 },
        duration: { concentration: true, rounds: 10 },
        changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }],
      },
    ],
  } as const;
  const bless = aSpell({ name: 'Segnen', level: 1, concentration: true, duration: 'Eine Minute', mechanics });
  const rowOf = (spell: Spell) => spellGroups(spells([entry(spell)]), sheet, t)[0]?.rows[0];

  it('Given ein Zauber mit Zielen, Then öffnet er den Dialog mit Wirkung und Dauer', () => {
    expect(rowOf(bless)?.dialog).toEqual({
      targets: { allies: 3, perSlotAbove: 1 },
      summary: 'itemEditor.effects.statOperations.add(itemEditor.effects.stats.armorClass()|+2) · Eine Minute',
    });
  });

  it('Given ein Zauber ohne Wirkung, Then bleibt es beim Aufklappen', () => {
    expect(rowOf(magicMissile)?.dialog).toBeNull();
  });

  it('Given ein Zaubertrick mit Wirkung, Then lässt er sich ohne Platz wirken', () => {
    expect(rowOf(aSpell({ name: 'Gabe', level: 0, mechanics }))?.castsWithoutSlot).toBe(true);
  });

  it('Given ein Platz, Then kennt die Option ihren Grad für die Höchstzahl der Ziele', () => {
    expect(rowOf(bless)?.castOptions[0]?.slotLevel).toBe(1);
  });
});

describe('ownCastTargets', () => {
  const sheetWith = { hitPoints: { current: 7, maximum: 14, temporary: 0 } };
  const wolf = { id: 'wolf', name: 'Wolf', hitPoints: { current: 9, maximum: 11, temporary: 0 } };

  it('Given der eigene Charakter, Then stehen Kürzel und genaue TP auf der Kachel', () => {
    const [target] = ownCastTargets({ id: 'elaria', name: 'Elaria', companions: [] }, sheetWith, t);

    expect([target?.id, target?.name, target?.initials, target?.hitPoints, target?.dashed]).toEqual([
      'elaria',
      'Elaria',
      'EL',
      '7 / 14',
      false,
    ]);
  });

  it('Given ein eigenes Wesen, Then steht es gestrichelt mit genauen TP und seinem Helden da', () => {
    const [, target] = ownCastTargets({ id: 'elaria', name: 'Elaria', companions: [wolf] }, sheetWith, t);

    expect([target?.id, target?.name, target?.hitPoints, target?.dashed]).toEqual([
      'wolf',
      'characters.spells.companionOf(Wolf|Elaria)',
      '9 / 11',
      true,
    ]);
  });
});

describe('comradeTargets', () => {
  const marik = { id: asCharacterId('marik'), name: 'Marik', companions: [] };

  it('Given genaue TP, Then stehen die Zahlen auf der Kachel', () => {
    const [target] = comradeTargets({ ...marik, health: { kind: 'exact', current: 24, maximum: 52 } }, t);

    expect(target?.hitPoints).toBe('24 / 52');
  });

  it('Given nur der Zustand, Then stehen keine Zahlen auf der Kachel', () => {
    const [target] = comradeTargets({ ...marik, health: { kind: 'status', status: 'wounded' } }, t);

    expect(target?.hitPoints).toBeNull();
  });

  it('Given nichts sichtbar, Then stehen keine Zahlen auf der Kachel', () => {
    const [target] = comradeTargets({ ...marik, health: { kind: 'hidden' } }, t);

    expect(target?.hitPoints).toBeNull();
  });

  it('Given ein Wesen des Kameraden, Then folgt es ihm und steht gestrichelt da', () => {
    const companions = [{ id: 'wolf', name: 'Wolf', health: { kind: 'hidden' } }] as const;

    const [, target] = comradeTargets({ ...marik, health: { kind: 'hidden' }, companions }, t);

    expect([target?.name, target?.hitPoints, target?.dashed]).toEqual([
      'characters.spells.companionOf(Wolf|Marik)',
      null,
      true,
    ]);
  });
});

describe('endsConcentration', () => {
  it('Given ein anderer Konzentrationszauber läuft, Then endet er', () => {
    expect(endsConcentration({ name: 'Segnen', concentration: true }, 'Hast')).toBe(true);
  });

  it('Given keine Konzentration läuft, Then endet nichts', () => {
    expect(endsConcentration({ name: 'Segnen', concentration: true }, null)).toBe(false);
  });

  it('Given derselbe Zauber läuft schon, Then gibt es keinen Hinweis', () => {
    expect(endsConcentration({ name: 'Segnen', concentration: true }, 'Segnen')).toBe(false);
  });
});
