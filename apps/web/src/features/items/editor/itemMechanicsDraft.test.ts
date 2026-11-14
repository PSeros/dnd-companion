import { type ItemMechanics, type ItemPower, NO_ITEM_MECHANICS } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import {
  itemMechanicsDraftOf,
  itemMechanicsOf,
  type ItemMechanicsDraft,
  newPower,
  withoutCharges,
  withoutCopyChoices,
} from './itemMechanicsDraft';

const shield = { kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 } as const;
const fire = { kind: 'damageDefense', defense: 'resistance', damageType: 'fire' } as const;
const wand: ItemPower = {
  name: 'Magisches Geschoss',
  effect: { kind: 'spell', spell: 'Magisches Geschoss' },
  cost: { kind: 'charges', amount: 1, perLevelAbove: 1, maxLevel: 3 },
};
const drink: ItemPower = { name: 'Trinken', effect: { kind: 'actions', actions: [] }, cost: { kind: 'consume' } };

const armored: ItemMechanics = {
  ...NO_ITEM_MECHANICS,
  passive: [
    { change: shield, when: 'noArmor' },
    { change: { ...shield, value: 1 }, when: 'noArmor' },
    { change: fire },
  ],
};

const charged: ItemMechanicsDraft = {
  ...itemMechanicsDraftOf({ charges: { maximum: 7, recharge: null, start: 'full' }, mechanics: NO_ITEM_MECHANICS }),
  powers: [wand, drink],
  variants: [
    { name: 'Feuer', passive: [{ change: fire }], powers: [{ ...wand, name: 'Feuerstrahl' }] },
    { name: 'Kälte', passive: [], powers: [] },
  ],
};

describe('itemMechanicsDraftOf', () => {
  it('Given zwei Werte ohne Rüstung und einer immer, When der Editor öffnet, Then sind es zwei Bausteine', () => {
    const draft = itemMechanicsDraftOf({ charges: null, mechanics: armored });

    expect(draft.passives).toEqual([
      { when: 'noArmor', changes: [shield, { ...shield, value: 1 }] },
      { when: null, changes: [fire] },
    ]);
  });

  it('Given Bausteine mit Bedingung, When gespeichert wird, Then trägt jeder Wert seine Bedingung', () => {
    const draft = itemMechanicsDraftOf({ charges: null, mechanics: armored });

    expect(itemMechanicsOf(draft).mechanics).toEqual(armored);
  });
});

describe('withoutCharges', () => {
  it('Given Eigenschaften, die Ladungen kosten, When die Ladungen entfernt werden, Then kosten sie nichts mehr', () => {
    const draft = withoutCharges(charged);

    expect([
      draft.charges,
      draft.powers.map(({ cost }) => cost.kind),
      draft.variants[0]?.powers.map(({ cost }) => cost.kind),
    ]).toEqual([null, ['free', 'consume'], ['free']]);
  });
});

describe('withoutCopyChoices', () => {
  it('Given Sorten und eine Zauberschriftrolle, When der Gegenstand nur ein Exemplar ist, Then fallen beide weg', () => {
    const draft = withoutCopyChoices({ ...charged, spellScroll: true });

    expect([draft.variants, draft.spellScroll]).toEqual([[], false]);
  });
});

describe('newPower', () => {
  it('Given es gibt schon „Eigenschaft 1“, When eine neue kommt, Then heißt sie „Eigenschaft 2“ und zählt nur', () => {
    const power = newPower([{ ...drink, name: 'Eigenschaft 1' }], (number) => `Eigenschaft ${number}`);

    expect(power).toEqual({ name: 'Eigenschaft 2', effect: { kind: 'actions', actions: [] }, cost: { kind: 'free' } });
  });
});
