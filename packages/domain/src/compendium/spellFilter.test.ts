import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import type { Spell } from './spell';
import { filterSpells } from './spellFilter';

function aSpell(overrides: Partial<Spell> & Pick<Spell, 'name'>): Spell {
  return {
    id: `2014:${overrides.name}`,
    slug: overrides.name,
    source: 'srd51',
    edition: '2014',
    level: 1,
    school: 'evocation',
    ritual: false,
    concentration: false,
    castingTime: '1 Aktion',
    range: '18 m',
    components: { verbal: true, somatic: true, material: null },
    duration: 'Unmittelbar',
    classes: ['wizard'],
    description: '',
    higherLevels: null,
    mechanics: NO_ENTRY_MECHANICS,
    ...overrides,
  };
}

const SPELLS: readonly Spell[] = [
  aSpell({ name: 'Feuerball', level: 3, classes: ['sorcerer', 'wizard'] }),
  aSpell({ name: 'Feuerpfeil', level: 0, classes: ['sorcerer', 'wizard'] }),
  aSpell({ name: 'Magie entdecken', level: 1, school: 'divination', ritual: true, concentration: true }),
  aSpell({ name: 'Heilendes Wort', level: 1, school: 'evocation', classes: ['bard', 'cleric', 'druid'] }),
  aSpell({ name: 'Spätzündender Feuerball', level: 7, classes: ['sorcerer', 'wizard'] }),
  aSpell({
    name: 'Segnen',
    level: 1,
    school: 'enchantment',
    concentration: true,
    classes: ['cleric'],
    edition: '2024',
  }),
];

const names = (spells: readonly Spell[]) => spells.map((spell) => spell.name);

describe('filterSpells', () => {
  it('sortiert ohne Filter nach Grad und dann alphabetisch', () => {
    expect(names(filterSpells(SPELLS, {}))).toEqual([
      'Feuerpfeil',
      'Heilendes Wort',
      'Magie entdecken',
      'Segnen',
      'Feuerball',
      'Spätzündender Feuerball',
    ]);
  });

  it('zeigt bei einer Suche Namensanfänge vor Treffern mitten im Namen', () => {
    expect(names(filterSpells(SPELLS, { query: 'feuerb' }))).toEqual(['Feuerball', 'Spätzündender Feuerball']);
  });

  it('filtert nach Graden, Schulen und Klassen (jeweils „eine davon“)', () => {
    const result = filterSpells(SPELLS, { levels: [1, 3], schools: ['evocation'], classes: ['cleric', 'wizard'] });

    expect(names(result)).toEqual(['Heilendes Wort', 'Feuerball']);
  });

  it('filtert nach Ritual und Konzentration', () => {
    expect(names(filterSpells(SPELLS, { ritual: true }))).toEqual(['Magie entdecken']);
    expect(names(filterSpells(SPELLS, { concentration: true }))).toEqual(['Magie entdecken', 'Segnen']);
  });

  it('filtert nach Regelversion', () => {
    expect(names(filterSpells(SPELLS, { edition: '2024' }))).toEqual(['Segnen']);
  });

  it('filtert nach Quelle', () => {
    const homebrew = aSpell({ name: 'Feenstaub', source: 'homebrew' });

    expect(names(filterSpells([...SPELLS, homebrew], { sources: ['homebrew'] }))).toEqual(['Feenstaub']);
  });
});
