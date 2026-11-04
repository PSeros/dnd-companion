import {
  type CampaignId,
  type Character,
  type CharacterFeature,
  characterFeatures,
  type CharacterId,
  type DerivedSheet,
  type FullSheetAccess,
  seesFullSheet,
  type UserId,
} from '@dnd/domain';
import { type CompendiumDeps, visibleCompendium, visibleItems } from '../compendium/visibleCompendium';
import { CharacterNotFoundError } from '../errors';
import { buildCatalogFor } from './buildOptions';
import { type CharacterSpellsView, characterSpellsView } from './characterSpellsView';
import { equippedSheet, type InventoryView } from './equippedSheet';
import { type CharacterSummary, summaryOf } from './listMyCharacters';
import { loadVisibleCharacter } from './loadVisibleCharacter';
import { referencedItems } from './referencedItems';
import { activeFormOf, type WildShapeView, wildShapeView } from './wildShapeView';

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
  /** null für Charaktere ohne Tiergestalt */
  readonly wildShape: WildShapeView | null;
}

/** Den ganzen Bogen sehen der Besitzer und die Spielleitung seines Abenteuers. */
export class GetCharacter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<CharacterView> {
    const { character, campaign, access, given } = await this.deps.unitOfWork.run(async (repositories) => {
      const visible = await loadVisibleCharacter(repositories, input);
      return { ...visible, given: await referencedItems(repositories, [visible.character]) };
    });
    if (!seesFullSheet(access)) {
      throw new CharacterNotFoundError(input.characterId);
    }
    const [catalog, { features, spells }, catalogItems, monsters] = await Promise.all([
      buildCatalogFor(this.deps.catalog, character.edition),
      visibleCompendium(this.deps, { viewerId: character.ownerId }),
      visibleItems(this.deps, { viewerId: character.ownerId }),
      this.deps.catalog.monsters(),
    ]);
    // Ohne Abenteuer gilt die einfache Traglast.
    const encumbrance = campaign?.rules.encumbrance ?? 'standard';
    const items = [...catalogItems, ...given];
    const form = activeFormOf(character, monsters);
    const { sheet, inventory } = equippedSheet(character, { catalog, items, encumbrance, form });
    return {
      character,
      summary: summaryOf(character),
      access,
      campaign: campaign === null ? null : { id: campaign.id, name: campaign.name },
      sheet,
      inventory,
      spells: characterSpellsView(character, { catalog, sheet, spells }),
      features: characterFeatures(character.build, catalog, features),
      wildShape: wildShapeView(character, { catalog, monsters, campaignRules: campaign?.rules ?? null }),
    };
  }
}
