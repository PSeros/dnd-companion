import {
  abilityPick,
  type ChoiceDemand,
  type ChoicePick,
  type Feature,
  listPick,
  spellPick,
  type SpellsChoiceSource,
} from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import type { SpellOption } from '../spells/PrepareSpellsDialog';
import { offeredSpells, spellChoiceModel, toggledSpell, withAbility, withList } from './spellChoicePresenter';

const SOURCE: SpellsChoiceSource = {
  kind: 'spells',
  lists: ['cleric', 'wizard'],
  abilities: ['intelligence', 'wisdom'],
  cantrips: 2,
  spells: 1,
  spellLevel: 1,
};

const spell = (name: string, level: number, classes: SpellOption['classes']): SpellOption => ({
  id: `2024:${name.toLowerCase()}`,
  name,
  level,
  classes,
  ritual: false,
  concentration: false,
});

const LIGHT = spell('Licht', 0, ['cleric', 'wizard']);
const FIRE_BOLT = spell('Feuerpfeil', 0, ['wizard']);
const BLESS = spell('Segnen', 1, ['cleric']);
const SHIELD = spell('Schild', 1, ['wizard']);

const demandOf = (picks: readonly ChoicePick[]): ChoiceDemand =>
  ({
    feature: { id: '2024:eingeweihter-der-magie', name: 'Eingeweihter der Magie' } as Feature,
    group: 'feat',
    choice: { source: SOURCE, count: { kind: 'fixed', count: 1 }, swappable: false },
    count: 5,
    picks,
    options: [listPick('cleric'), listPick('wizard'), abilityPick('intelligence'), abilityPick('wisdom')],
    widerOptions: [],
  }) as ChoiceDemand;

describe('withList', () => {
  it('Given Klerikerliste, Weisheit und Segnen, When zur Magierliste gewechselt wird, Then bleibt nur das Attribut', () => {
    const demand = demandOf([listPick('cleric'), abilityPick('wisdom'), spellPick(BLESS)]);

    expect(withList(demand, 'wizard').picks).toEqual([listPick('wizard'), abilityPick('wisdom')]);
  });
});

describe('withAbility', () => {
  it('Given Weisheit gewählt, When Intelligenz gewählt wird, Then ersetzt sie Weisheit', () => {
    const demand = demandOf([listPick('cleric'), abilityPick('wisdom')]);

    expect(withAbility(demand, 'intelligence').picks).toEqual([listPick('cleric'), abilityPick('intelligence')]);
  });
});

describe('toggledSpell', () => {
  it('Given schon ein Zauber des 1. Grades, When ein zweiter gewählt wird, Then bleibt es bei einem', () => {
    const demand = demandOf([listPick('wizard'), spellPick(SHIELD)]);

    expect(toggledSpell(demand, BLESS).picks).toEqual([listPick('wizard'), spellPick(SHIELD)]);
  });
});

describe('offeredSpells', () => {
  it('Given die Magierliste, Then stehen nur ihre Zaubertricks zur Wahl, mit „Auch andere“ alle', () => {
    const model = spellChoiceModel(demandOf([listPick('wizard')]));
    if (model === null) {
      throw new Error('Keine Zauberwahl');
    }
    const spells = [LIGHT, FIRE_BOLT, BLESS, SHIELD];

    expect([
      offeredSpells(model, { spells, level: 0, wide: false }).map(({ name }) => name),
      offeredSpells(model, { spells, level: 1, wide: true }).map(({ name }) => name),
    ]).toEqual([
      ['Licht', 'Feuerpfeil'],
      ['Segnen', 'Schild'],
    ]);
  });
});
