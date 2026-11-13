import { describe, expect, it } from 'vitest';
import type { Item } from '../compendium/item';
import { type ItemPower, NO_ITEM_MECHANICS } from '../compendium/itemMechanics';
import { itemOfCopy, scrollValues } from './itemCopy';

function anItem(changes: Partial<Item> = {}): Item {
  return {
    id: '2014:trank-des-widerstands',
    slug: 'trank-des-widerstands',
    source: 'srd51',
    edition: '2014',
    name: 'Trank des Widerstands',
    category: 'potion',
    rarity: 'uncommon',
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: null,
    bundle: 1,
    weapon: null,
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: '',
    ...changes,
  };
}

const DRINK: ItemPower = { name: 'Trinken', effect: { kind: 'actions', actions: [] }, cost: { kind: 'consume' } };
const RESISTANCE = anItem({
  mechanics: {
    ...NO_ITEM_MECHANICS,
    powers: [DRINK],
    variants: [
      {
        name: 'Feuer',
        passive: [{ change: { kind: 'damageDefense', defense: 'resistance', damageType: 'fire' } }],
        powers: [{ ...DRINK, name: 'Löschen' }],
      },
      { name: 'Kälte', passive: [], powers: [] },
    ],
  },
});
const SCROLL = anItem({
  name: 'Zauberschriftrolle',
  category: 'scroll',
  mechanics: { ...NO_ITEM_MECHANICS, spellScroll: true },
});

describe('itemOfCopy', () => {
  it('Given ein Exemplar ohne Sorte und Rolle, Then bleibt der Gegenstand derselbe', () => {
    expect(itemOfCopy(RESISTANCE, { variant: null, scroll: null })).toBe(RESISTANCE);
  });

  it('Given die Sorte Feuer, Then trägt der Name sie in Klammern', () => {
    expect(itemOfCopy(RESISTANCE, { variant: 'Feuer', scroll: null }).name).toBe('Trank des Widerstands (Feuer)');
  });

  it('Given die Sorte Feuer, Then kommen ihre passiven Werte zu den festen dazu', () => {
    expect(itemOfCopy(RESISTANCE, { variant: 'Feuer', scroll: null }).mechanics.passive).toEqual([
      { change: { kind: 'damageDefense', defense: 'resistance', damageType: 'fire' } },
    ]);
  });

  it('Given die Sorte Feuer, Then kommen ihre Eigenschaften nach den festen', () => {
    const copy = itemOfCopy(RESISTANCE, { variant: 'Feuer', scroll: null });

    expect(copy.mechanics.powers.map((power) => power.name)).toEqual(['Trinken', 'Löschen']);
  });

  it('Given eine Sorte, die es nicht mehr gibt, Then bleibt der Gegenstand ohne Sorte', () => {
    expect(itemOfCopy(RESISTANCE, { variant: 'Säure', scroll: null })).toBe(RESISTANCE);
  });

  it('Given eine Schriftrolle mit Feuerball auf Grad 4, Then wirkt sie ihn einmal mit SG 15 und +7', () => {
    const copy = itemOfCopy(SCROLL, {
      variant: null,
      scroll: { spell: { id: '2014:feuerball', name: 'Feuerball', level: 3 }, level: 4 },
    });

    expect(copy.mechanics.powers).toEqual([
      {
        name: 'Feuerball',
        effect: { kind: 'spell', spell: 'Feuerball', level: 4, saveDc: 15, attackBonus: 7 },
        cost: { kind: 'consume' },
      },
    ]);
  });

  it('Given eine Schriftrolle mit Feuerball, Then trägt der Name den Zauber in Klammern', () => {
    const copy = itemOfCopy(SCROLL, {
      variant: null,
      scroll: { spell: { id: '2014:feuerball', name: 'Feuerball', level: 3 }, level: 3 },
    });

    expect(copy.name).toBe('Zauberschriftrolle (Feuerball)');
  });
});

describe('scrollValues', () => {
  it.each([
    [0, 13, 5],
    [2, 13, 5],
    [3, 15, 7],
    [4, 15, 7],
    [5, 17, 9],
    [6, 17, 9],
    [7, 18, 10],
    [8, 18, 10],
    [9, 19, 11],
  ])('Given Grad %i, Then SG %i und Angriff +%i', (level, saveDc, attackBonus) => {
    expect(scrollValues(level)).toEqual({ saveDc, attackBonus });
  });
});
