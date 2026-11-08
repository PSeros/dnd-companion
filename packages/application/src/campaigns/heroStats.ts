import type { Campaign, Character, Item } from '@dnd/domain';
import { buildCatalogFor } from '../characters/buildOptions';
import { equippedSheet } from '../characters/equippedSheet';
import { activeFormOf } from '../characters/wildShapeView';
import type { CompendiumDeps } from '../compendium/visibleCompendium';

/** Was die Spielleitung auf einen Blick braucht */
export interface HeroStats {
  readonly hitPoints: number;
  readonly hitPointMaximum: number;
  readonly armorClass: number;
  readonly initiative: number;
  readonly passivePerception: number;
  /** Der Geschicklichkeitswert entscheidet bei gleicher Initiative. */
  readonly dexterity: number;
}

export type StatsOf = (character: Character) => HeroStats | null;

/** Lädt einmal, was alle Bögen eines Abenteuers brauchen; null, solange ein Bogen nicht berechnet werden kann */
export async function heroStatsOf(
  deps: Pick<CompendiumDeps, 'catalog'>,
  input: { readonly campaign: Pick<Campaign, 'edition' | 'rules'>; readonly given: readonly Item[] },
): Promise<StatsOf> {
  const { campaign, given } = input;
  const [catalog, catalogItems, monsters] = await Promise.all([
    buildCatalogFor(deps.catalog, campaign.edition),
    deps.catalog.items(),
    deps.catalog.monsters(),
  ]);
  const items = [...catalogItems, ...given];
  return (character) => {
    const { sheet } = equippedSheet(character, {
      catalog,
      items,
      encumbrance: campaign.rules.encumbrance,
      form: activeFormOf(character, monsters),
    });
    return sheet === null
      ? null
      : {
          hitPoints: character.state.hitPoints,
          hitPointMaximum: sheet.hitPoints.maximum,
          armorClass: sheet.armorClass,
          initiative: sheet.initiative.modifier,
          passivePerception: sheet.skills.perception.passive,
          dexterity: sheet.abilities.dexterity.score,
        };
  };
}
