import type { ClassTable } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { spellPreparationOf } from './spellPreparation';

const table = (columns: readonly string[]): ClassTable => ({ columns, rows: [] });

describe('spellPreparationOf', () => {
  it('Given „Bekannte Zauber“ (Barde 2014), When gelesen wird, Then kennt die Klasse eine feste Liste', () => {
    const preparation = spellPreparationOf(
      table(['Übungsbonus', 'Bekannte Zaubertricks', 'Bekannte Zauber']),
      'bard',
      'full',
    );

    expect(preparation).toEqual({
      mode: 'known',
      spells: { kind: 'column', column: 'Bekannte Zauber' },
      cantripsColumn: 'Bekannte Zaubertricks',
    });
  });

  it('Given keine Zauberspalte beim Paladin 2014, When gelesen wird, Then bereitet er halbe Stufe plus Modifikator vor', () => {
    const preparation = spellPreparationOf(table(['Übungsbonus', 'Merkmale']), 'paladin', 'half');

    expect(preparation).toEqual({
      mode: 'prepared',
      spells: { kind: 'levelPlusModifier', divisor: 2 },
      cantripsColumn: null,
    });
  });

  it('Given „Vorbereitete Zauber“ beim Magier 2024, When gelesen wird, Then bereitet er aus dem Zauberbuch vor', () => {
    const preparation = spellPreparationOf(
      table(['Übungsbonus', 'Zaubertricks', 'Vorbereitete Zauber']),
      'wizard',
      'full',
    );

    expect(preparation).toEqual({
      mode: 'spellbook',
      spells: { kind: 'column', column: 'Vorbereitete Zauber' },
      cantripsColumn: 'Zaubertricks',
    });
  });
});
