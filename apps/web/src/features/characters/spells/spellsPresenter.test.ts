import type { CharacterSpellsView, MonsterSummary } from '@dnd/application';
import { asCharacterId, type DerivedSheet, NO_ENTRY_MECHANICS, type Spell } from '@dnd/domain';
import { aMonster, aSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  castBlocked,
  castChangeOf,
  type CastChoice,
  type CastEntryModel,
  type CastTarget,
  castingTimingOf,
  comradeTargets,
  endsConcentration,
  initialTargetIds,
  matchesSpellFilter,
  ownCastTargets,
  spellCastEntry,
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
  summons: [],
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
      healing: null,
      summon: null,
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

describe('Heilen und Beschwören im Dialog', () => {
  const cure = aSpell({
    name: 'Wunden heilen',
    duration: 'Unmittelbar',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
    },
  });
  const familiar = aSpell({
    name: 'Vertrauten finden',
    duration: 'Unmittelbar',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'summon', creatures: ['Eule'], count: 2, exclusive: false }],
    },
  });
  const owl = aMonster({ name: 'Eule' });
  const dialogOf = (spell: Spell, summons: readonly MonsterSummary[] = []) => {
    const view = { ...entry(spell), summons };
    const dialog = spellGroups(spells([view]), sheet, t)[0]?.rows[0]?.dialog;
    if (dialog === null || dialog === undefined) {
      throw new Error('Kein Dialog');
    }
    return dialog;
  };
  const aTarget = (id: string): CastTarget => ({
    id,
    name: id,
    initials: 'XX',
    ring: '',
    hitPoints: null,
    dashed: false,
  });
  const ENTRY: CastEntryModel = {
    target: { kind: 'spell', spellId: '2014:x' },
    name: 'X',
    level: 1,
    concentration: false,
    options: [],
    needsOption: true,
  };
  const FEATURE_ENTRY: CastEntryModel = {
    ...ENTRY,
    target: { kind: 'feature', featureId: 'talent' },
    level: 0,
    needsOption: false,
  };
  const choice = (changes: Partial<CastChoice> = {}): CastChoice => ({
    option: { poolId: 'spellSlot:1', label: '1', remaining: 1, slotLevel: 1 },
    targetIds: [],
    healing: '',
    creatureId: null,
    count: '1',
    ...changes,
  });

  it('Given Wunden heilen, Then fragt der Dialog nach dem Betrag', () => {
    const dialog = dialogOf(cure);

    expect([dialog.healing, dialog.summon, dialog.summary]).toEqual([
      { prefill: null },
      null,
      'characters.spells.heals() · Unmittelbar',
    ]);
  });

  it('Given Vertrauten finden, Then zeigt der Dialog Kreaturen statt Ziele', () => {
    const dialog = dialogOf(familiar, [owl]);

    expect([dialog.targets, dialog.summon?.maximum, dialog.summon?.creatures.map(({ name }) => name)]).toEqual([
      null,
      2,
      ['Eule'],
    ]);
  });

  it('Given ein Zauber ohne Ziele, Then ist auch der eigene Charakter nicht vorgewählt', () => {
    expect(initialTargetIds(dialogOf(familiar, [owl]), [aTarget('elaria')])).toEqual([]);
  });

  it('Given der eigene Charakter ist das einzige Ziel, Then ist er vorgewählt', () => {
    expect(initialTargetIds(dialogOf(cure), [aTarget('elaria')])).toEqual(['elaria']);
  });

  it('Given mehrere mögliche Ziele, Then ist keines vorgewählt', () => {
    expect(initialTargetIds(dialogOf(cure), [aTarget('elaria'), aTarget('marik')])).toEqual([]);
  });

  it('Given Heilung auf ein Ziel ohne Betrag, Then ist Wirken gesperrt', () => {
    expect(castBlocked(dialogOf(cure), ENTRY, choice({ targetIds: ['elaria'] }))).toBe(true);
  });

  it('Given Heilung mit Betrag, Then lässt sich wirken', () => {
    expect(castBlocked(dialogOf(cure), ENTRY, choice({ targetIds: ['elaria'], healing: '5' }))).toBe(false);
  });

  it('Given keine Kreatur gewählt, Then ist Wirken gesperrt', () => {
    expect(castBlocked(dialogOf(familiar, [owl]), ENTRY, choice())).toBe(true);
  });

  it('Given mehr Wesen als erlaubt, Then ist Wirken gesperrt', () => {
    expect(castBlocked(dialogOf(familiar, [owl]), ENTRY, choice({ creatureId: owl.id, count: '3' }))).toBe(true);
  });

  it('Given ein Merkmal ohne wählbaren Platz, Then lässt es sich ohne Option auslösen', () => {
    const entry: CastEntryModel = { ...FEATURE_ENTRY };

    expect(castBlocked(dialogOf(cure), entry, choice({ option: undefined, targetIds: ['a'], healing: '2' }))).toBe(
      false,
    );
  });

  it('Given ein Merkmal, Then schickt das Kommando seine Kennung', () => {
    const change = castChangeOf(
      FEATURE_ENTRY,
      dialogOf(cure),
      choice({ option: undefined, targetIds: ['a'], healing: '2' }),
    );

    expect(change).toEqual({ kind: 'useFeature', featureId: 'talent', targetIds: ['a'], healing: 2 });
  });

  it('Given kein freier Platz, Then ist Wirken gesperrt', () => {
    expect(castBlocked(dialogOf(cure), ENTRY, choice({ option: undefined }))).toBe(true);
  });

  it('Given eine Beschwörung, Then schickt das Kommando Kreatur und Anzahl', () => {
    const change = castChangeOf(ENTRY, dialogOf(familiar, [owl]), choice({ creatureId: owl.id, count: '2' }));

    expect(change).toEqual({
      kind: 'castSpell',
      spellId: '2014:x',
      poolId: 'spellSlot:1',
      targetIds: [],
      summon: { creatureId: owl.id, count: 2 },
    });
  });

  it('Given eine Heilung, Then schickt das Kommando den Betrag', () => {
    const change = castChangeOf(ENTRY, dialogOf(cure), choice({ targetIds: ['a'], healing: '7' }));

    expect(change).toEqual({
      kind: 'castSpell',
      spellId: '2014:x',
      poolId: 'spellSlot:1',
      targetIds: ['a'],
      healing: 7,
    });
  });
});

describe('spellCastEntry', () => {
  const row = spellGroups(spells([entry(detectMagic)]), sheet, t)[0]?.rows[0];

  it('Given ein Ritual, Then steht neben den Plätzen die Option ohne Platz', () => {
    const options = row === undefined ? [] : spellCastEntry(row, t).options;

    expect(options.at(-1)).toEqual({
      poolId: null,
      label: 'asRitual()',
      remaining: null,
      slotLevel: null,
    });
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
