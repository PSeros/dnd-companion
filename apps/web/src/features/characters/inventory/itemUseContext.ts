import type { CharacterView, ComradeView } from '@dnd/application';
import { type CastTarget, comradeTargets, ownCastTargets } from '../spells/spellsPresenter';
import type { ItemUseContext } from './itemPowersPresenter';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Was Karte und Favoriten zum Benutzen brauchen: Bogen, Zauber der Gegenstände, Wirkungen, Tiergestalt */
export function itemUseContextOf(view: CharacterView, t: Translate): ItemUseContext {
  return {
    sheet: view.sheet,
    itemSpells: view.itemSpells,
    itemCreatures: view.itemCreatures,
    effects: view.character.state.effects,
    castingBlocked: view.wildShape?.castingBlocked === true,
    t,
  };
}

/** Der eigene Charakter mit seinen Wesen und die Kameraden des Abenteuers */
export function castTargetsOf(view: CharacterView, comrades: readonly ComradeView[], t: Translate): CastTarget[] {
  const { sheet } = view;
  return sheet === null
    ? []
    : [...ownCastTargets(view.character, sheet, t), ...comrades.flatMap((comrade) => comradeTargets(comrade, t))];
}
