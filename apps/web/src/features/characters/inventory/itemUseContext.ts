import type { CharacterView } from '@dnd/application';
import { type CastTargets, ownCastTargets } from '../spells/spellsPresenter';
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

/** Der eigene Charakter mit seinen Wesen; Kameraden gibt es nur im Abenteuer. */
export function castTargetsOf(view: CharacterView, t: Translate): CastTargets {
  const { sheet } = view;
  return {
    own: sheet === null ? [] : ownCastTargets(view.character, sheet, t),
    hasComrades: sheet !== null && view.campaign !== null,
  };
}
