import { describe, expect, it } from 'vitest';
import { type EntryMechanics, NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import type { Monster } from '../compendium/monster';
import {
  assertCastTargets,
  conditionsToRemove,
  effectOfAction,
  fixedHealing,
  InvalidCastTargetsError,
  maximumTargets,
  summonActionOf,
  summonCandidates,
  summonMaximum,
  targetsOf,
  temporaryHitPointsAmount,
} from './castEffects';

const BLESS: EntryMechanics = {
  ...NO_ENTRY_MECHANICS,
  actions: [
    {
      kind: 'effect',
      targets: { allies: 3, perSlotAbove: 1 },
      duration: { concentration: true, rounds: 10 },
      changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
    },
  ],
};

const SUMMON: EntryMechanics = {
  ...NO_ENTRY_MECHANICS,
  actions: [{ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: false }],
};

const elaria = { id: 'elaria', name: 'Elaria' };

describe('targetsOf', () => {
  it('Given eine Wirkung mit Zielen, Then stehen ihre Ziele fest', () => {
    expect(targetsOf(BLESS)).toEqual({ allies: 3, perSlotAbove: 1 });
  });

  it('Given nur eine Beschwörung, Then gibt es keine Ziele', () => {
    expect(targetsOf(SUMMON)).toBeNull();
  });
});

describe('maximumTargets', () => {
  const targets = { allies: 3, perSlotAbove: 1 };

  it('Given der Platz des Zaubergrades, Then bleibt es bei der Grundzahl', () => {
    expect(maximumTargets(targets, { spellLevel: 1, slotLevel: 1 })).toBe(3);
  });

  it('Given ein Platz zwei Grade höher, Then kommen zwei Ziele dazu', () => {
    expect(maximumTargets(targets, { spellLevel: 1, slotLevel: 3 })).toBe(5);
  });

  it('Given kein Platz, Then bleibt es bei der Grundzahl', () => {
    expect(maximumTargets(targets, { spellLevel: 1, slotLevel: null })).toBe(3);
  });
});

describe('effectOfAction', () => {
  const context = {
    name: 'Segnen',
    source: 'spell',
    caster: elaria,
    level: { spellLevel: 1, slotLevel: 1 },
    variant: null,
  } as const;

  it('Given Segnen, Then trägt die Wirkung Wirker, Konzentration und zehn Runden am Wirker', () => {
    const effect = effectOfAction(
      {
        kind: 'effect',
        targets: { allies: 3, perSlotAbove: 1 },
        duration: { concentration: true, rounds: 10 },
        changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
      },
      context,
    );

    expect(effect).toEqual({
      name: 'Segnen',
      source: 'spell',
      changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
      duration: { kind: 'rounds', remaining: 10, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' },
      concentrationOf: 'elaria',
      casterName: 'Elaria',
    });
  });

  it('Given eine Wirkung ohne Runden und Konzentration, Then gilt sie bis zum Beenden und ist an nichts gebunden', () => {
    const effect = effectOfAction(
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0 },
        duration: { concentration: false, rounds: null },
        changes: [],
      },
      { ...context, name: 'Schutz' },
    );

    expect(effect).toEqual({
      name: 'Schutz',
      source: 'spell',
      changes: [],
      duration: { kind: 'untilRemoved' },
      casterName: 'Elaria',
    });
  });
});

describe('summonActionOf', () => {
  it('Given eine Beschwörung, Then wird sie gefunden', () => {
    expect(summonActionOf(SUMMON)).toEqual({ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: false });
  });

  it('Given keine Beschwörung, Then gibt es keine', () => {
    expect(summonActionOf(BLESS)).toBeNull();
  });
});

describe('summonCandidates', () => {
  const owl2014 = { id: '2014:eule', name: 'Eule', edition: '2014' } as Monster;
  const owl2024 = { id: '2024:eule', name: 'Eule', edition: '2024' } as Monster;
  const cat2014 = { id: '2014:katze', name: 'Katze', edition: '2014' } as Monster;

  it('Given Namen, Then werden sie je Regelversion aufgelöst und folgen der Liste', () => {
    const result = summonCandidates([owl2014, owl2024, cat2014], { names: ['Katze', 'Eule'], edition: '2014' });

    expect(result).toEqual([cat2014, owl2014]);
  });

  it('Given ein Name fehlt im Bestiarium, Then fällt er weg', () => {
    expect(summonCandidates([owl2014], { names: ['Greif'], edition: '2014' })).toEqual([]);
  });
});

describe('assertCastTargets', () => {
  const allowed = ['elaria', 'marik'];

  it('Given erlaubte Ziele in der Höchstzahl, Then ist alles in Ordnung', () => {
    expect(() => assertCastTargets(['elaria', 'marik'], { maximum: 2, allowed })).not.toThrow();
  });

  it('Given mehr Ziele als erlaubt, Then wird abgelehnt', () => {
    expect(() => assertCastTargets(['elaria', 'marik'], { maximum: 1, allowed })).toThrow(InvalidCastTargetsError);
  });

  it('Given ein Ziel außerhalb der Auswahl, Then wird abgelehnt', () => {
    expect(() => assertCastTargets(['fremd'], { maximum: 3, allowed })).toThrow(InvalidCastTargetsError);
  });

  it('Given dasselbe Ziel zweimal, Then wird abgelehnt', () => {
    expect(() => assertCastTargets(['elaria', 'elaria'], { maximum: 3, allowed })).toThrow(InvalidCastTargetsError);
  });
});

describe('temporaryHitPointsAmount', () => {
  const sheet = {
    level: 5,
    abilities: { charisma: { score: 16, modifier: 3 } },
  } as unknown as Parameters<typeof temporaryHitPointsAmount>[1]['sheet'];
  const level = { spellLevel: 1, slotLevel: 1 };

  it('Given Stufe und Attribut, Then zählen beide', () => {
    expect(temporaryHitPointsAmount({ perLevel: 1, ability: 'charisma' }, { sheet, level })).toBe(8);
  });

  it('Given kein Attribut, Then zählt nur die Stufe', () => {
    expect(temporaryHitPointsAmount({ perLevel: 2, ability: null }, { sheet, level })).toBe(10);
  });

  it('Given ein fester Betrag mit Zuwachs und ein Platz zwei Grade höher, Then wächst er zweimal', () => {
    const amount = { perLevel: 0, ability: null, base: 5, perSlotAbove: 5 };

    expect(temporaryHitPointsAmount(amount, { sheet, level: { spellLevel: 1, slotLevel: 3 } })).toBe(15);
  });
});

describe('maximumTargets mit Reichweite Selbst', () => {
  it('Given ein Zauber nur auf sich selbst und ein höherer Platz, Then bleibt es bei einem Ziel', () => {
    expect(maximumTargets({ allies: 1, perSlotAbove: 1, self: true }, { spellLevel: 1, slotLevel: 3 })).toBe(1);
  });
});

describe('effectOfAction mit Erweiterungen', () => {
  const context = { name: 'Schutz vor Energie', source: 'spell', caster: elaria } as const;
  const level = { spellLevel: 3, slotLevel: 3 };
  const fire = { kind: 'damageDefense', defense: 'resistance', damageType: 'fire' } as const;
  const cold = { kind: 'damageDefense', defense: 'resistance', damageType: 'cold' } as const;
  const action = {
    kind: 'effect',
    targets: { allies: 1, perSlotAbove: 0 },
    duration: { concentration: false, rounds: null },
    changes: [],
  } as const;

  it('Given eine Dauer bis zur langen Rast, Then endet die Wirkung mit ihr', () => {
    const effect = effectOfAction(
      { ...action, duration: { concentration: false, rounds: null, endsOnRest: 'longRest' } },
      { ...context, level, variant: null },
    );

    expect(effect.duration).toEqual({ kind: 'untilRest', rest: 'longRest' });
  });

  it('Given eine Dauer, solange temporäre TP da sind, Then ist die Wirkung an sie gebunden', () => {
    const effect = effectOfAction(
      { ...action, duration: { concentration: false, rounds: null, whileTemporaryHitPoints: true } },
      { ...context, level, variant: null },
    );

    expect(effect.endsWithTemporaryHitPoints).toBe(true);
  });

  it('Given ein Zustand, Then trägt die Wirkung ihn', () => {
    const effect = effectOfAction({ ...action, condition: 'invisible' }, { ...context, level, variant: null });

    expect(effect.condition).toBe('invisible');
  });

  it('Given eine gewählte Variante, Then kommen ihre Änderungen dazu und der Name nennt sie', () => {
    const effect = effectOfAction(
      {
        ...action,
        variants: [
          { name: 'Feuer', changes: [fire] },
          { name: 'Kälte', changes: [cold] },
        ],
      },
      { ...context, level, variant: 'Kälte' },
    );

    expect([effect.name, effect.changes]).toEqual(['Schutz vor Energie (Kälte)', [cold]]);
  });

  it('Given Varianten, aber keine gewählt, Then wird abgelehnt', () => {
    const withVariants = { ...action, variants: [{ name: 'Feuer', changes: [fire] }] };

    expect(() => effectOfAction(withVariants, { ...context, level, variant: null })).toThrow(InvalidCastTargetsError);
  });

  it('Given eine unbekannte Variante, Then wird abgelehnt', () => {
    const withVariants = { ...action, variants: [{ name: 'Feuer', changes: [fire] }] };

    expect(() => effectOfAction(withVariants, { ...context, level, variant: 'Gift' })).toThrow(InvalidCastTargetsError);
  });

  it('Given höhere Grade und ein passender Platz, Then gilt der höchste erreichte Grad', () => {
    const bonus = (value: number) =>
      ({ kind: 'weaponBonus', attack: value, damage: value, when: 'meleeWeapon' }) as const;
    const effect = effectOfAction(
      {
        ...action,
        changes: [bonus(1)],
        higherSlots: [
          { minSlot: 4, changes: [bonus(2)] },
          { minSlot: 6, changes: [bonus(3)] },
        ],
      },
      { ...context, level: { spellLevel: 2, slotLevel: 5 }, variant: null },
    );

    expect(effect.changes).toEqual([bonus(2)]);
  });
});

describe('fixedHealing', () => {
  const targets = { allies: 1, perSlotAbove: 0 };

  it('Given ein fester Betrag mit Zuwachs und ein Platz einen Grad höher, Then wächst er einmal', () => {
    const heal = { kind: 'heal', targets, amount: 70, perSlotAbove: 10 } as const;

    expect(fixedHealing(heal, { spellLevel: 6, slotLevel: 7 })).toBe(80);
  });

  it('Given ein eingetippter Betrag, Then gibt es keinen festen', () => {
    expect(fixedHealing({ kind: 'heal', targets, amount: 'entered' }, { spellLevel: 1, slotLevel: 1 })).toBeNull();
  });
});

describe('summonMaximum', () => {
  it('Given zwei Wesen mehr je Grad und ein Platz einen Grad höher, Then kommen zwei dazu', () => {
    const summon = { kind: 'summon', creatures: ['Skelett'], count: 1, exclusive: false, perSlotAbove: 2 } as const;

    expect(summonMaximum(summon, { spellLevel: 3, slotLevel: 4 })).toBe(3);
  });
});

describe('conditionsToRemove', () => {
  const targets = { allies: 1, perSlotAbove: 0 };
  const lesserRestoration = {
    kind: 'removeConditions',
    targets,
    conditions: ['blinded', 'poisoned'],
    pick: 'one',
  } as const;

  it('Given alle genannten enden, Then sind es alle', () => {
    expect(conditionsToRemove({ ...lesserRestoration, pick: 'all' }, null)).toEqual(['blinded', 'poisoned']);
  });

  it('Given einer wird gewählt, Then endet nur er', () => {
    expect(conditionsToRemove(lesserRestoration, 'poisoned')).toEqual(['poisoned']);
  });

  it('Given ein Zustand außerhalb der Liste, Then wird abgelehnt', () => {
    expect(() => conditionsToRemove(lesserRestoration, 'charmed')).toThrow(InvalidCastTargetsError);
  });
});
