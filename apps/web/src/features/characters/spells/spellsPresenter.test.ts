import type { CharacterSpellsView, MonsterSummary } from '@dnd/application';
import {
  asCharacterId,
  type DerivedSheet,
  type EntryMechanics,
  type HealAction,
  NO_ENTRY_MECHANICS,
  type Spell,
} from '@dnd/domain';
import { aMonster, aSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  castBlocked,
  castChangeOf,
  castDialogOf,
  type CastChoice,
  type CastDialogModel,
  type CastEntryModel,
  type CastTarget,
  castingTimingOf,
  comradeTargets,
  endsConcentration,
  healingPrefillOf,
  initialTargetIds,
  isUnlimited,
  matchesSpellFilter,
  needsComrades,
  ownCastTargets,
  reachableTargets,
  spellCastEntry,
  spellGroups,
} from './spellsPresenter';
import { sharedBonusOf } from './healingChoice';
import { healingCastOf, rollText } from './rollPresenter';
import { summonableCreatures, summonMaximumOf } from './summonPresenter';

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
  grantedBy: null,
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

  it('Given ein Zauber aus Eingeweihter der Magie mit vollem Vorrat, Then geht er zuerst ohne Platz, dann mit Plätzen', () => {
    const pool = { kind: 'feature', id: 'grant:magie:segnen', name: 'Segnen', maximum: 1, recharges: [] };
    const withPool = { resources: [{ pool, used: 0, remaining: 1 }, slot(1, 2)] } as unknown as DerivedSheet;
    const chosen = { ...entry(magicMissile, { className: 'Eingeweihter der Magie (Magier)' }), freePoolId: pool.id };

    const [first] = spellGroups(spells([chosen]), withPool, t);

    expect(first?.rows[0]?.castOptions.map(({ poolId, label }) => [poolId, label])).toEqual([
      ['grant:magie:segnen', 'characters.features.freeCast()'],
      ['spellSlot:1', 'characters.spells.grade(1)'],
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
      enteredTemporaryHitPoints: false,
      summon: null,
      variants: [],
      conditionChoices: [],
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

describe('Was zu würfeln ist', () => {
  const plain = (key: string) => key;
  const slotOption = (slotLevel: number) => ({ poolId: `spellSlot:${slotLevel}`, label: '', remaining: 1, slotLevel });
  const cure = { roll: { dice: '1W8', dicePerSlotAbove: 1, ability: 'spellcasting' }, modifier: 4 } as const;

  it('Given Wunden heilen, When der 3. Grad gewählt ist, Then steht 3W8 + 4 da', () => {
    expect(rollText(cure, { level: 1, option: slotOption(3), t: plain })).toBe('3W8 + 4');
  });

  it('Given ein negativer Modifikator, Then wird er abgezogen', () => {
    expect(rollText({ ...cure, modifier: -1 }, { level: 1, option: slotOption(1), t: plain })).toBe('1W8 − 1');
  });

  it('Given Vampirgriff, Then zählt die Hälfte', () => {
    const drain = { roll: { dice: '3W6', half: true }, modifier: null } as const;

    expect(rollText(drain, { level: 3, option: slotOption(3), t })).toBe('characters.spells.halfOf(3W6)');
  });

  describe('mit Jünger des Lebens', () => {
    const spellHealing = { bonuses: [{ base: 2, perSpellLevel: 1 }], maximized: false } as const;
    const lifeSheet = {
      ...sheet,
      abilities: { wisdom: { score: 14, modifier: 2 } },
      spellcasting: [{ className: 'Kleriker', ability: 'wisdom' }],
      spellHealing,
    } as unknown as DerivedSheet;
    type Heal = Pick<HealAction, 'amount' | 'perSlotAbove' | 'withoutBonus' | 'roll' | 'shared'>;
    const healing = (action: Heal): EntryMechanics => ({
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, ...action }],
    });
    const dialogOf = (action: Heal, level?: number) => {
      const entry = { mechanics: healing(action), duration: '', ...(level === undefined ? {} : { level }) };
      const dialog = castDialogOf(entry, { summons: [], sheet: lifeSheet, t });
      if (dialog === null) {
        throw new Error('Kein Dialog');
      }
      return dialog;
    };
    const textOf = (dialog: ReturnType<typeof dialogOf>, level: number) =>
      dialog.healing?.roll === undefined
        ? null
        : rollText(dialog.healing.roll, { level, option: slotOption(level), t: plain });

    it('Given Wunden heilen, Then steht der Bonus im Würfelvorschlag', () => {
      expect(textOf(dialogOf({ amount: 'entered', roll: cure.roll }, 1), 1)).toBe('1W8 + 5');
    });

    it('Given ein Merkmal, das heilt, Then zählt der Bonus nicht', () => {
      expect(textOf(dialogOf({ amount: 'entered', roll: { dice: '2W6' } }), 1)).toBe('2W6');
    });

    it('Given Vampirgriff, Then kommt der Bonus nach dem Halbieren', () => {
      const drain = { amount: 'entered', roll: { dice: '3W6', half: true } } as const;

      expect(textOf(dialogOf(drain, 3), 3)).toBe('characters.spells.halfOf + 5');
    });

    it('Given Heilung mit festem Betrag, Then ist er samt Bonus vorbelegt', () => {
      expect(healingPrefillOf(dialogOf({ amount: 70, perSlotAbove: 10 }, 6), 6, slotOption(7))).toBe('89');
    });

    it('Given Massen-Heilung, Then kommt der Bonus je Ziel neben den Vorrat', () => {
      const { healing } = dialogOf({ amount: 'entered', shared: { total: 700 } }, 9);
      const bonus = healing === null ? null : sharedBonusOf(healing, healingCastOf(9, slotOption(9)));

      expect([healing?.sharedTotal, bonus]).toEqual([700, 11]);
    });

    it('Given Wiederbeleben, Then bleibt es bei 1 TP', () => {
      expect(healingPrefillOf(dialogOf({ amount: 1, withoutBonus: true }, 3), 3, slotOption(3))).toBe('1');
    });
  });

  it('Given ein Zauber zweier Klassen, Then zählt das Attribut der Klasse, für die er dasteht', () => {
    const casterSheet = {
      ...sheet,
      abilities: { intelligence: { score: 18, modifier: 4 }, wisdom: { score: 14, modifier: 2 } },
      spellcasting: [
        { className: 'Magier', ability: 'intelligence' },
        { className: 'Kleriker', ability: 'wisdom' },
      ],
    } as unknown as DerivedSheet;
    const spell = aSpell({
      name: 'Wunden heilen',
      mechanics: {
        ...NO_ENTRY_MECHANICS,
        actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered', roll: cure.roll }],
      },
    });

    const row = spellGroups(spells([entry(spell, { className: 'Kleriker' })]), casterSheet, t)[0]?.rows[0];

    expect(row?.dialog?.healing?.roll?.modifier).toBe(2);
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
    healingShares: {},
    temporaryHitPoints: '',
    creatureId: null,
    count: '1',
    variant: null,
    condition: null,
    ...changes,
  });

  it('Given Wunden heilen, Then fragt der Dialog nach dem Betrag', () => {
    const dialog = dialogOf(cure);

    expect([dialog.healing, dialog.summon, dialog.summary]).toEqual([
      { prefill: null, perSlotAbove: 0 },
      null,
      'characters.spells.heals() · Unmittelbar',
    ]);
  });

  it('Given Vertrauten finden, Then zeigt der Dialog Kreaturen statt Ziele', () => {
    const dialog = dialogOf(familiar, [owl]);

    expect([dialog.targets, dialog.summon?.action.count, dialog.summon?.creatures.map(({ name }) => name)]).toEqual([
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

  describe('mit einem Vorrat zum Aufteilen', () => {
    const preserveLife = {
      ...dialogOf(cure),
      targets: { allies: 99, perSlotAbove: 0 },
      healing: { prefill: null, perSlotAbove: 0, sharedTotal: 10 },
    } as const;
    const shared = (healingShares: Record<string, string>) =>
      choice({ option: undefined, targetIds: ['elaria', 'marik'], healingShares });

    it.each([
      ['alles verteilt ist', { elaria: '4', marik: '6' }, false],
      ['zu viel verteilt ist', { elaria: '5', marik: '6' }, true],
      ['ein Ziel leer ausgeht', { elaria: '4' }, true],
    ])('Given 10 TP, When %s, Then ist Auslösen gesperrt: %j → %s', (_, shares, blocked) => {
      expect(castBlocked(preserveLife, FEATURE_ENTRY, shared(shares))).toBe(blocked);
    });

    it('Then schickt das Kommando nur die Anteile der gewählten Ziele', () => {
      const change = castChangeOf(FEATURE_ENTRY, preserveLife, shared({ elaria: '4', marik: '6', wolf: '9' }));

      expect(change).toEqual({
        kind: 'useFeature',
        featureId: 'talent',
        targetIds: ['elaria', 'marik'],
        healingShares: [
          { targetId: 'elaria', amount: 4 },
          { targetId: 'marik', amount: 6 },
        ],
      });
    });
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

describe('Wahl, Zustände, Selbst und höhere Grade im Dialog', () => {
  const dialogOf = (spell: Spell) => {
    const dialog = spellGroups(spells([entry(spell)]), sheet, t)[0]?.rows[0]?.dialog;
    if (dialog === null || dialog === undefined) {
      throw new Error('Kein Dialog');
    }
    return dialog;
  };
  const targets = { allies: 1, perSlotAbove: 0 };
  const protection = aSpell({
    name: 'Schutz vor Energie',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [
        {
          kind: 'effect',
          targets,
          duration: { concentration: true, rounds: null },
          changes: [],
          variants: [
            { name: 'Feuer', changes: [] },
            { name: 'Kälte', changes: [] },
          ],
        },
      ],
    },
  });
  const restoration = aSpell({
    name: 'Schwache Genesung',
    duration: 'Unmittelbar',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'removeConditions', targets, conditions: ['blinded', 'poisoned'], pick: 'one' }],
    },
  });
  const heal = aSpell({
    name: 'Heilung',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'heal', targets, amount: 70, perSlotAbove: 10 }],
    },
  });
  const falseLife = aSpell({
    name: 'Falsches Leben',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'temporaryHitPoints', targets: { ...targets, self: true }, amount: 'entered' }],
    },
  });
  const animateDead = aSpell({
    name: 'Tote beleben',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'summon', creatures: ['Skelett'], count: 1, exclusive: false, perSlotAbove: 2 }],
    },
  });
  const ENTRY: CastEntryModel = {
    target: { kind: 'spell', spellId: '2014:x' },
    name: 'X',
    level: 1,
    concentration: false,
    options: [],
    needsOption: true,
  };
  const option = (slotLevel: number) => ({ poolId: `spellSlot:${slotLevel}`, label: '', remaining: 1, slotLevel });
  const choice = (changes: Partial<CastChoice> = {}): CastChoice => ({
    option: option(1),
    targetIds: ['elaria'],
    healing: '',
    healingShares: {},
    temporaryHitPoints: '',
    creatureId: null,
    count: '1',
    variant: null,
    condition: null,
    ...changes,
  });
  const aTarget = (id: string): CastTarget => ({
    id,
    name: id,
    initials: 'XX',
    ring: '',
    hitPoints: null,
    dashed: false,
  });

  it('Given Schutz vor Energie, Then bietet der Dialog die Schadensarten zur Wahl', () => {
    expect(dialogOf(protection).variants).toEqual(['Feuer', 'Kälte']);
  });

  it('Given ein Ziel, aber keine Wahl, Then ist Wirken gesperrt', () => {
    expect(castBlocked(dialogOf(protection), ENTRY, choice())).toBe(true);
  });

  it('Given eine Wahl, Then schickt das Kommando sie mit', () => {
    const change = castChangeOf(ENTRY, dialogOf(protection), choice({ variant: 'Kälte' }));

    expect(change).toEqual({
      kind: 'castSpell',
      spellId: '2014:x',
      poolId: 'spellSlot:1',
      targetIds: ['elaria'],
      variant: 'Kälte',
    });
  });

  it('Given Schwache Genesung, Then stehen die Zustände zur Wahl und die Zusammenfassung nennt sie', () => {
    const dialog = dialogOf(restoration);

    expect([dialog.conditionChoices.map(({ condition }) => condition), dialog.summary]).toEqual([
      ['blinded', 'poisoned'],
      'characters.spells.endsConditions.one(characters.sheet.conditionNames.blinded(), characters.sheet.conditionNames.poisoned()) · Unmittelbar',
    ]);
  });

  it('Given Schwache Genesung mit gewähltem Zustand, Then schickt das Kommando ihn mit', () => {
    const change = castChangeOf(ENTRY, dialogOf(restoration), choice({ condition: 'poisoned' }));

    expect(change).toMatchObject({ condition: 'poisoned' });
  });

  it('Given Heilung auf einem Platz einen Grad höher, Then ist der Betrag um 10 höher vorbelegt', () => {
    expect(healingPrefillOf(dialogOf(heal), 6, option(7))).toBe('80');
  });

  it('Given Falsches Leben ohne Betrag, Then ist Wirken gesperrt', () => {
    expect(castBlocked(dialogOf(falseLife), ENTRY, choice())).toBe(true);
  });

  it('Given Falsches Leben mit Betrag, Then schickt das Kommando die temporären TP', () => {
    const change = castChangeOf(ENTRY, dialogOf(falseLife), choice({ temporaryHitPoints: '9' }));

    expect(change).toMatchObject({ temporaryHitPoints: 9 });
  });

  it('Given Reichweite Selbst, Then bleibt nur der eigene Charakter als Ziel', () => {
    const reachable = reachableTargets(dialogOf(falseLife), {
      targets: [aTarget('elaria'), aTarget('marik')],
      characterId: 'elaria',
    });

    expect(reachable.map(({ id }) => id)).toEqual(['elaria']);
  });

  it('Given Tote beleben auf einem Platz einen Grad höher, Then sind drei Wesen erlaubt', () => {
    expect(summonMaximumOf(dialogOf(animateDead).summon, { level: 1, option: option(2), creatureId: null })).toBe(3);
  });

  it('Given Tiere beschwören auf seinem Grad, Then stehen nur Tiere bis HG 2 zur Wahl, und Wölfe kommen zu acht', () => {
    const conjureAnimals = aSpell({
      name: 'Tiere beschwören',
      level: 1,
      mechanics: {
        ...NO_ENTRY_MECHANICS,
        actions: [
          {
            kind: 'summon',
            creatures: [],
            count: 1,
            exclusive: false,
            byChallenge: {
              types: ['beast'],
              options: [
                { count: 1, maxChallenge: 2 },
                { count: 8, maxChallenge: 0.25 },
              ],
              higherSlots: [],
            },
          },
        ],
      },
    });
    const wolf = aMonster({ name: 'Wolf', challengeRating: 0.25 });
    const mammoth = aMonster({ name: 'Mammut', challengeRating: 6 });
    const view = { ...entry(conjureAnimals), summons: [wolf, mammoth] };
    const dialog = spellGroups(spells([view]), sheet, t)[0]?.rows[0]?.dialog ?? null;
    if (dialog === null) {
      throw new Error('Kein Dialog');
    }
    const level = { level: 1, option: option(1) };

    expect([
      summonableCreatures(dialog.summon, level).map(({ name }) => name),
      summonMaximumOf(dialog.summon, { ...level, creatureId: wolf.id }),
    ]).toEqual([['Wolf'], 8]);
  });

  it('Given beliebig viele Ziele, Then gilt die Höchstzahl als unbegrenzt', () => {
    expect(isUnlimited(99)).toBe(true);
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

describe('needsComrades', () => {
  const dialogFor = (targets: CastDialogModel['targets']): CastDialogModel => ({
    summary: '',
    targets,
    healing: null,
    enteredTemporaryHitPoints: false,
    summon: null,
    variants: [],
    conditionChoices: [],
  });
  const others = dialogFor({ allies: 3, perSlotAbove: 1 });
  const onlySelf = dialogFor({ allies: 1, perSlotAbove: 0, self: true });

  it.each([
    { name: 'ein Zauber auf Verbündete im Abenteuer', dialog: others, hasComrades: true, needed: true },
    { name: 'ein Zauber auf Verbündete ohne Abenteuer', dialog: others, hasComrades: false, needed: false },
    { name: 'Reichweite „Selbst“', dialog: onlySelf, hasComrades: true, needed: false },
    { name: 'eine reine Beschwörung', dialog: dialogFor(null), hasComrades: true, needed: false },
  ])('Given $name, Then lädt der Dialog die Kameraden: $needed', ({ dialog, hasComrades, needed }) => {
    expect(needsComrades(dialog, { own: [], hasComrades })).toBe(needed);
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
