import {
  type BuildCatalog,
  type CampaignId,
  type Character,
  companionBondOf,
  type CharacterFeature,
  type CharacterId,
  creatureForSummoner,
  type DerivedSheet,
  type FullSheetAccess,
  type Monster,
  type ResolvedBuild,
  resolveBuild,
  seesFullSheet,
  type Spell,
  summonerOf,
  type UserId,
} from '@dnd/domain';
import { type MonsterSummary } from '../compendium/searchMonsters';
import { type CompendiumDeps, compendiumWith, visibleHomebrew } from '../compendium/visibleCompendium';
import { CharacterNotFoundError } from '../errors';
import { buildCatalogFor } from './buildOptions';
import { homebrewFeaturesFrom, referencedCreatures, withHomebrewFeatures, withKeptCreatures } from './homebrewFeatures';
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
  /** Die Favoriten als Liste der Gefährten */
  readonly companionRoster: {
    readonly forms: readonly WildShapeFormView[];
    /** Ein Merkmal erlaubt den Tiergefährten-Bund beim Rufen. */
    readonly canBond: boolean;
  };
}

/** Den ganzen Bogen sehen der Besitzer und die Spielleitung seines Abenteuers. */
export class GetCharacter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<CharacterView> {
    const { character, campaign, access, given, homebrew, kept } = await this.loadVisible(input);
    const [baseCatalog, { features, spells, items: catalogItems, monsters: visible }] = await Promise.all([
      buildCatalogFor(this.deps.catalog, character.edition),
      compendiumWith(this.deps.catalog, homebrew),
    ]);
    const catalog = withHomebrewFeatures(baseCatalog, homebrewFeaturesFrom(homebrew.entries, [character]));
    // Ohne Abenteuer gilt die einfache Traglast.
    const encumbrance = campaign?.rules.encumbrance ?? 'standard';
    const items = [...catalogItems, ...given];
    const monsters = withKeptCreatures(visible, kept);
    const form = activeFormOf(character, monsters);
    const { sheet, inventory } = equippedSheet(character, { catalog, items, encumbrance, form });
    // Aufgelöst, damit Werte nach Stufe und Attribut als feste Zahlen dastehen
    const resolved = resolveBuild(character.build, { ...catalog, features });
    const owned = resolved.features;
    const creatures = creaturesFor(monsters, { resolved, sheet });
    // Rufen lässt sich nur, was der Besitzer noch sieht.
    const summonable = creatures.filter(({ id }) => !kept.some((creature) => creature.id === id) || isIn(visible, id));
    return {
      character,
      summary: summaryOf(character),
      access,
      campaign: campaign === null ? null : { id: campaign.id, name: campaign.name },
      sheet,
      inventory,
      features: owned,
      ...spellViewsOf(character, { owned, inventory, catalog, sheet, spells, monsters: summonable }),
      wildShape: wildShapeView(character, { catalog, monsters, campaignRules: campaign?.rules ?? null }),
      companionRoster: companionRosterOf(character, { monsters: creatures, catalog }),
    };
  }

  /** Das Homebrew des Besitzers einmal: Es füllt das Kompendium und den Aufbau. */
  private loadVisible(input: { readonly actorId: UserId; readonly characterId: CharacterId }) {
    return this.deps.unitOfWork.read(async (repositories) => {
      const { character, campaign, access } = await loadVisibleCharacter(repositories, input);
      if (!seesFullSheet(access)) {
        throw new CharacterNotFoundError(input.characterId);
      }
      const [given, homebrew, kept] = await Promise.all([
        referencedItems(repositories, [character]),
        visibleHomebrew(repositories, { viewerId: character.ownerId }),
        referencedCreatures(repositories, [character]),
      ]);
      return { character, campaign, access, given, homebrew, kept };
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

function isIn(monsters: readonly Monster[], id: string): boolean {
  return monsters.some((monster) => monster.id === id);
}

/** Wesen, die mit dem Beschwörer wachsen, stehen mit seinen Werten zur Wahl. */
function creaturesFor(
  monsters: readonly Monster[],
  context: { readonly resolved: ResolvedBuild; readonly sheet: DerivedSheet | null },
): readonly Monster[] {
  const { resolved, sheet } = context;
  if (sheet === null) {
    return monsters;
  }
  const summoner = summonerOf(resolved, sheet);
  return monsters.map((monster) => creatureForSummoner(monster, summoner));
}

function companionRosterOf(
  character: Character,
  { monsters, catalog }: { readonly monsters: readonly Monster[]; readonly catalog: BuildCatalog },
): CharacterView['companionRoster'] {
  const byId = new Map(monsters.map((monster) => [monster.id, monster]));
  return {
    forms: character.favoriteCreatureIds.map((id) => ({ id, monster: byId.get(id) ?? null })),
    canBond: companionBondOf(resolveBuild(character.build, catalog)) !== null,
  };
}
