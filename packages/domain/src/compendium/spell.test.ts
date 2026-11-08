import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import { keepingSpellMechanics, parseSpellComponents, type Spell } from './spell';

const aSpell = (changes: Partial<Spell> = {}): Spell => ({
  id: '2014:segnen',
  slug: 'segnen',
  source: 'srd51',
  edition: '2014',
  name: 'Segnen',
  level: 1,
  school: 'enchantment',
  ritual: false,
  concentration: true,
  castingTime: '1 Aktion',
  range: '9 m',
  components: { verbal: true, somatic: true, material: null },
  duration: 'Konzentration, bis zu 1 Minute',
  classes: ['cleric'],
  description: 'SRD-Text',
  higherLevels: null,
  mechanics: NO_ENTRY_MECHANICS,
  ...changes,
});

const summon = {
  ...NO_ENTRY_MECHANICS,
  actions: [{ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: false }],
} as const;

describe('keepingSpellMechanics', () => {
  it('Given ein Paketzauber ohne Mechanik, When er das SRD ersetzt, Then bleibt die Wirkung des SRD', () => {
    const srd = aSpell({ mechanics: summon });
    const pack = aSpell({ source: 'pack:vault', description: 'Eigener Text' });

    const [result] = keepingSpellMechanics([srd], [pack]);

    expect([result?.description, result?.mechanics]).toEqual(['Eigener Text', summon]);
  });

  it('Given ein Paketzauber mit eigener Mechanik, When er das SRD ersetzt, Then gilt seine', () => {
    const own = { ...summon, actions: [{ kind: 'summon', creatures: ['Katze'], count: 1, exclusive: false }] } as const;
    const srd = aSpell({ mechanics: summon });
    const pack = aSpell({ source: 'pack:vault', mechanics: own });

    const [result] = keepingSpellMechanics([srd], [pack]);

    expect(result?.mechanics).toEqual(own);
  });
});

describe('parseSpellComponents', () => {
  it('liest verbale, Gesten- und Materialkomponente samt Beschreibung', () => {
    expect(parseSpellComponents('V, G, M (eine Prise Schwefel)')).toEqual({
      verbal: true,
      somatic: true,
      material: 'eine Prise Schwefel',
    });
  });

  it('kennt Zauber ohne Materialkomponente', () => {
    expect(parseSpellComponents('V')).toEqual({ verbal: true, somatic: false, material: null });
  });
});
