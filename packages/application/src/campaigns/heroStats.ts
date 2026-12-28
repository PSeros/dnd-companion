import type { BuildCatalog, Campaign, Character, Item, Monster } from '@dnd/domain';
import { buildCatalogFor } from '../characters/buildOptions';
import { equippedSheet } from '../characters/equippedSheet';
import { type ReferencedContent, withHomebrewFeatures, withKeptCreatures } from '../characters/homebrewFeatures';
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

/**
 * Lädt einmal, was alle Bögen eines Abenteuers brauchen; null, solange ein Bogen nicht berechnet werden kann.
 * Gegenstände und Homebrew-Merkmale kommen aus der Transaktion des Aufrufers (`referencedContent`).
 */
export async function heroStatsOf(
  deps: Pick<CompendiumDeps, 'catalog'>,
  input: { readonly campaign: Pick<Campaign, 'edition' | 'rules'> } & ReferencedContent,
): Promise<StatsOf> {
  const { campaign } = input;
  const [catalog, catalogItems, monsters] = await Promise.all([
    buildCatalogFor(deps.catalog, campaign.edition),
    deps.catalog.items(),
    deps.catalog.monsters(),
  ]);
  const context: StatsContext = {
    catalog: withHomebrewFeatures(catalog, input.homebrew),
    items: [...catalogItems, ...input.given],
    monsters: withKeptCreatures(monsters, input.creatures),
    campaign,
  };
  return (character) => statsOf(character, context);
}

interface StatsContext {
  readonly catalog: BuildCatalog;
  readonly items: readonly Item[];
  readonly monsters: readonly Monster[];
  readonly campaign: Pick<Campaign, 'rules'>;
}

function statsOf(character: Character, context: StatsContext): HeroStats | null {
  const { sheet } = equippedSheet(character, {
    catalog: context.catalog,
    items: context.items,
    encumbrance: context.campaign.rules.encumbrance,
    form: activeFormOf(character, context.monsters),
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
}
