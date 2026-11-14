import type { D20Value, DerivedSheet } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { conditionalTexts, rollHints, traitRows } from './traitsPresenter';

const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;

const sheetWith = (traits: Partial<Pick<DerivedSheet, 'senses' | 'defenses' | 'conditionImmunities'>>) =>
  ({
    senses: {},
    defenses: { resistance: [], immunity: [], vulnerability: [] },
    conditionImmunities: [],
    ...traits,
  }) as unknown as DerivedSheet;

describe('traitRows', () => {
  it('Given nichts davon, Then gibt es keine Zeile', () => {
    expect(traitRows(sheetWith({}), t)).toEqual([]);
  });

  it('Given Dunkelsicht und Blindsicht, Then stehen beide in einer Zeile mit Metern', () => {
    const rows = traitRows(sheetWith({ senses: { blindsight: 3, darkvision: 18 } }), t);

    expect(rows).toEqual([
      {
        key: 'senses',
        label: 'characters.sheet.traits.senses()',
        value: 'itemEditor.effects.senses.darkvision() 18 m, itemEditor.effects.senses.blindsight() 3 m',
      },
    ]);
  });

  it('Given Immunität gegen Gift und gegen Vergiftet, Then stehen Schadensart und Zustand in derselben Zeile', () => {
    const sheet = sheetWith({
      defenses: { resistance: [], immunity: ['poison'], vulnerability: [] },
      conditionImmunities: ['poisoned'],
    });

    expect(traitRows(sheet, t).map(({ key, value }) => [key, value])).toEqual([
      ['immunity', 'items.damageTypes.poison(), characters.sheet.conditionNames.poisoned()'],
    ]);
  });
});

describe('conditionalTexts', () => {
  it('Given Vorteil gegen Gift, Then lautet der Hinweis so', () => {
    const value = { conditional: [{ mode: 'advantage', against: 'poison' }] } as unknown as D20Value;

    expect(conditionalTexts(value, t)).toEqual([
      'characters.sheet.conditional.advantage(itemEditor.effects.threats.poison())',
    ]);
  });

  it('Given +4 nur beim Türen-Aufbrechen, Then nennt der Hinweis den Bonus', () => {
    const value = { conditional: [{ bonus: 4, against: 'breakingDoors' }] } as unknown as D20Value;

    expect(conditionalTexts(value, t)).toEqual([
      'characters.sheet.conditional.bonus(+4|itemEditor.effects.threats.breakingDoors())',
    ]);
  });
});

describe('rollHints', () => {
  const plain = { conditional: [], minimumRoll: null } as const;
  const charm = { conditional: [{ mode: 'advantage', against: 'charmed' }], minimumRoll: null } as const;

  it('Given Vorteil gegen Bezauberung auf allen Würfen, Then steht er einmal unter der Sammelbezeichnung', () => {
    const hints = rollHints(
      [
        { label: 'STR', value: charm },
        { label: 'WEI', value: charm },
      ],
      { all: 'Rettungswürfe', t },
    );

    expect(hints).toEqual([
      { label: 'Rettungswürfe', text: 'characters.sheet.conditional.advantage(itemEditor.effects.threats.charmed())' },
    ]);
  });

  it('Given einen Mindestwurf nur bei einer Fertigkeit, Then nennt der Hinweis diese', () => {
    const hints = rollHints(
      [
        { label: 'Athletik', value: plain },
        { label: 'Motiv erkennen', value: { conditional: [], minimumRoll: 10 } },
      ],
      { all: 'Fertigkeiten', t },
    );

    expect(hints).toEqual([{ label: 'Motiv erkennen', text: 'characters.sheet.minimumRoll(10)' }]);
  });
});
