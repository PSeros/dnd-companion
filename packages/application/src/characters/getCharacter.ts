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
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import { CharacterNotFoundError } from '../errors';
import { buildCatalogFor } from './buildOptions';
import { type CharacterSpellsView, characterSpellsView } from './characterSpellsView';
import { equippedSheet, type InventoryView } from './equippedSheet';
import { type CharacterSummary, summaryOf } from './listMyCharacters';
import { loadVisibleCharacter } from './loadVisibleCharacter';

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
}

/** Den ganzen Bogen sehen der Besitzer und die Spielleitung seines Abenteuers. */
export class GetCharacter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<CharacterView> {
    const { character, campaign, access } = await this.deps.unitOfWork.run((repositories) =>
      loadVisibleCharacter(repositories, input),
    );
    if (!seesFullSheet(access)) {
      throw new CharacterNotFoundError(input.characterId);
    }
    const [catalog, { features, spells }, items] = await Promise.all([
      buildCatalogFor(this.deps.catalog, character.edition),
      visibleCompendium(this.deps, { viewerId: character.ownerId }),
      this.deps.catalog.items(),
    ]);
    // Ohne Abenteuer gilt die einfache Traglast.
    const encumbrance = campaign?.rules.encumbrance ?? 'standard';
    const { sheet, inventory } = equippedSheet(character, { catalog, items, encumbrance });
    return {
      character,
      summary: summaryOf(character),
      access,
      campaign: campaign === null ? null : { id: campaign.id, name: campaign.name },
      sheet,
      inventory,
      spells: characterSpellsView(character, { catalog, sheet, spells }),
      features: characterFeatures(character.build, catalog, features),
    };
  }
}
