import {
  type BuildCatalog,
  type CampaignId,
  type Character,
  companionBondOf,
  type CharacterFeature,
  type CharacterId,
  type DerivedSheet,
  filterMonsters,
  type FullSheetAccess,
  type Monster,
  resolveBuild,
  seesFullSheet,
  type Spell,
  type UserId,
} from '@dnd/domain';
import { type MonsterSummary, monsterSummary } from '../compendium/searchMonsters';
import { type CompendiumDeps, visibleCompendium, visibleItems } from '../compendium/visibleCompendium';
import { CharacterNotFoundError } from '../errors';
import { characterCatalogFor } from './homebrewFeatures';
import { referencedItems } from './referencedItems';
import {
  type CharacterSpellsView,
  characterSpellsView,
  type GrantedSpellView,
  grantedSpellsView,
  type ItemSpellView,
  featureCreaturesView,
  itemCreaturesView,
  itemSpellsView,
} from './characterSpellsView';
import { equippedSheet, type InventoryView } from './equippedSheet';
import { type CharacterSummary, summaryOf } from './listMyCharacters';
import { loadVisibleCharacter } from './loadVisibleCharacter';
import { activeFormOf, type WildShapeFormView, type WildShapeView, wildShapeView } from './wildShapeView';

export interface CharacterView {
  readonly character: Character;
  readonly summary: CharacterSummary;
  /** Der Besitzer darf alles ändern, die Spielleitung nur lesen. */
  readonly access: FullSheetAccess;
  /** Das Abenteuer, in dem der Charakter spielt */
  readonly campaign: { readonly id: CampaignId; readonly name: string } | null;
  /** null, wenn die Klasse im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly sheet: DerivedSheet | null;
  readonly inventory: InventoryView;
  readonly spells: CharacterSpellsView;
  /** Merkmale aus dem Kompendium samt Homebrew, das der Besitzer sehen darf */
  readonly features: readonly CharacterFeature[];
  readonly grantedSpells: readonly GrantedSpellView[];
  /** Die Zauber, die Gegenstände im Inventar wirken */
  readonly itemSpells: readonly ItemSpellView[];
  /** Die Wesen, die Eigenschaften der Gegenstände im Inventar rufen */
  readonly itemCreatures: readonly MonsterSummary[];
  /** Die Wesen, die Merkmale beim Auslösen rufen */
  readonly featureCreatures: readonly MonsterSummary[];
  /** null für Charaktere ohne Tiergestalt */
  readonly wildShape: WildShapeView | null;
  /** Die Favoriten als Liste der Gefährten und was man dazu suchen kann */
  readonly companionRoster: {
    readonly forms: readonly WildShapeFormView[];
    readonly options: readonly MonsterSummary[];
    /** Ein Merkmal erlaubt den Tiergefährten-Bund beim Rufen. */
    readonly canBond: boolean;
  };
}

/** Den ganzen Bogen sehen der Besitzer und die Spielleitung seines Abenteuers. */
export class GetCharacter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<CharacterView> {
    const { character, campaign, access, given, catalog } = await this.loadVisible(input);
    if (!seesFullSheet(access)) {
      throw new CharacterNotFoundError(input.characterId);
    }
    const [{ features, spells }, catalogItems, monsters] = await Promise.all([
      visibleCompendium(this.deps, { viewerId: character.ownerId }),
      visibleItems(this.deps, { viewerId: character.ownerId }),
      this.deps.catalog.monsters(),
    ]);
    // Ohne Abenteuer gilt die einfache Traglast.
    const encumbrance = campaign?.rules.encumbrance ?? 'standard';
    const items = [...catalogItems, ...given];
    const form = activeFormOf(character, monsters);
    const { sheet, inventory } = equippedSheet(character, { catalog, items, encumbrance, form });
    // Aufgelöst, damit Werte nach Stufe und Attribut als feste Zahlen dastehen
    const owned = resolveBuild(character.build, { ...catalog, features }).features;
    return {
      character,
      summary: summaryOf(character),
      access,
      campaign: campaign === null ? null : { id: campaign.id, name: campaign.name },
      sheet,
      inventory,
      features: owned,
      ...spellViewsOf(character, { owned, inventory, catalog, sheet, spells, monsters }),
      wildShape: wildShapeView(character, { catalog, monsters, campaignRules: campaign?.rules ?? null }),
      companionRoster: companionRosterOf(character, { monsters, catalog }),
    };
  }

  private loadVisible(input: { readonly actorId: UserId; readonly characterId: CharacterId }) {
    return this.deps.unitOfWork.run(async (repositories) => {
      const visible = await loadVisibleCharacter(repositories, input);
      return {
        ...visible,
        given: await referencedItems(repositories, [visible.character]),
        catalog: await characterCatalogFor(this.deps.catalog, repositories, visible.character),
      };
    });
  }
}

/** Zauber der Klassen, die Merkmale gewähren und die Gegenstände wirken */
function spellViewsOf(
  character: Character,
  context: {
    readonly owned: readonly CharacterFeature[];
    readonly inventory: InventoryView;
    readonly catalog: BuildCatalog;
    readonly sheet: DerivedSheet | null;
    readonly spells: readonly Spell[];
    readonly monsters: readonly Monster[];
  },
): Pick<CharacterView, 'spells' | 'grantedSpells' | 'itemSpells' | 'itemCreatures' | 'featureCreatures'> {
  const { catalog, sheet, spells, monsters } = context;
  const edition = character.edition;
  const items = context.inventory.entries.map(({ item }) => item);
  return {
    spells: characterSpellsView(character, { catalog, sheet, spells, monsters }),
    grantedSpells: grantedSpellsView(context.owned, { spells, monsters, edition }),
    itemSpells: itemSpellsView(items, { spells, monsters, edition }),
    itemCreatures: itemCreaturesView(items, { monsters, edition }),
    featureCreatures: featureCreaturesView(
      context.owned.map(({ feature }) => feature),
      { monsters, edition },
    ),
  };
}

function companionRosterOf(
  character: Character,
  { monsters, catalog }: { readonly monsters: readonly Monster[]; readonly catalog: BuildCatalog },
): CharacterView['companionRoster'] {
  const byId = new Map(monsters.map((monster) => [monster.id, monster]));
  return {
    forms: character.favoriteCreatureIds.map((id) => ({ id, monster: byId.get(id) ?? null })),
    options: filterMonsters(monsters, { edition: character.edition }).map(monsterSummary),
    canBond: companionBondOf(resolveBuild(character.build, catalog)) !== null,
  };
}
