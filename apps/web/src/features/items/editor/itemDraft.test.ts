import { type Item, NO_ITEM_MECHANICS } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { customItemOf, draftFromTemplate, draftOf, EMPTY_DRAFT, type ItemDraft } from './itemDraft';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? (key.split('.').at(-1) ?? key) : `${key.split('.').at(-1)}:${Object.values(values).join('/')}`;

const fang: ItemDraft = {
  ...EMPTY_DRAFT,
  name: ' Giftzahn ',
  category: 'weapon',
  weight: '0,5',
  costAmount: '500',
  bonus: 1,
  weapon: {
    ...EMPTY_DRAFT.weapon,
    damage: [
      { dice: '1W4', type: 'piercing' },
      { dice: ' 1W4 ', type: 'poison' },
    ],
    properties: ['finesse', 'thrown'],
    rangeNormal: '6',
    rangeLong: '18',
  },
};

describe('customItemOf', () => {
  it('Given ein Dolch mit Giftschaden, When gespeichert wird, Then ist der erste Teil Grundschaden und der Rest Zusatzschaden', () => {
    const weapon = customItemOf(fang, t).weapon;

    expect([weapon?.damage, weapon?.extraDamage]).toEqual([
      { dice: '1W4', type: 'piercing' },
      [{ dice: '1W4', type: 'poison' }],
    ]);
  });

  it('Given Komma, Preis und Wurfweite, When gespeichert wird, Then sind es Zahlen und die Eigenschaften stehen als Text', () => {
    const item = customItemOf(fang, t);

    expect([item.weight, item.cost, item.weapon?.range, item.weapon?.propertiesText]).toEqual([
      0.5,
      { amount: 500, coin: 'gp' },
      { normal: 6, long: 18 },
      'finesse, thrown (rangeText:6/18)',
    ]);
  });

  it('Given Waffenwerte bei einem Trank, When gespeichert wird, Then fallen Waffe, Rüstung und Bonus weg', () => {
    const item = customItemOf({ ...fang, category: 'potion' }, t);

    expect([item.weapon, item.armor, item.bonus]).toEqual([null, null, null]);
  });
});

describe('draftFromTemplate', () => {
  const longsword = {
    id: '2014:langschwert',
    slug: 'langschwert',
    source: 'srd51',
    edition: '2014',
    name: 'Langschwert',
    category: 'weapon',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: { amount: 15, coin: 'gp' },
    weight: 1.5,
    bundle: 1,
    weapon: {
      category: 'martial',
      kind: 'melee',
      damage: { dice: '1W8', type: 'slashing' },
      extraDamage: [],
      ability: null,
      versatileDice: '1W10',
      range: null,
      properties: ['versatile'],
      propertiesText: 'Vielseitig (1W10)',
      mastery: null,
    },
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: '',
  } satisfies Item;

  it('Given ein Langschwert als Vorlage, When es übernommen wird, Then stehen Name, Preis und Schaden im Editor', () => {
    const draft = draftFromTemplate(EMPTY_DRAFT, longsword);

    expect([draft.name, draft.costAmount, draft.weight, draft.weapon.damage, draft.weapon.versatileDice]).toEqual([
      'Langschwert',
      '15',
      '1,5',
      [{ dice: '1W8', type: 'slashing' }],
      '1W10',
    ]);
  });

  it('Given eine magische Waffe ohne eigene Werte, When sie übernommen wird, Then bleiben die bisherigen Waffenwerte', () => {
    const draft = draftFromTemplate(fang, { ...longsword, name: 'Flammenzunge', rarity: 'rare', weapon: null });

    expect([draft.name, draft.weapon]).toEqual(['Flammenzunge', fang.weapon]);
  });

  it('Given Mithral als Vorlage auf einem Plattenpanzer, When sie übernommen wird, Then fallen Stärke und Nachteil weg', () => {
    const plate: ItemDraft = {
      ...EMPTY_DRAFT,
      category: 'armor',
      armor: { type: 'heavy', armorClass: '18', strength: '15', stealthDisadvantage: true },
    };
    const mithral = {
      ...longsword,
      name: 'Mithralrüstung',
      category: 'armor',
      weapon: null,
      mechanics: { ...NO_ITEM_MECHANICS, unhinderedArmor: true },
    } satisfies Item;

    const draft = draftFromTemplate(plate, mithral);

    expect([draft.armor, customItemOf(draft, t).mechanics.unhinderedArmor]).toEqual([
      { type: 'heavy', armorClass: '18', strength: '', stealthDisadvantage: false },
      undefined,
    ]);
  });
});

describe('draftOf', () => {
  it('Given ein gespeicherter Gegenstand, When er bearbeitet wird, Then ergibt Speichern wieder dasselbe', () => {
    const saved = customItemOf(fang, t);

    expect(customItemOf(draftOf(saved), t)).toEqual(saved);
  });
});
