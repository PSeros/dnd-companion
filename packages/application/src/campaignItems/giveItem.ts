import {
  assertCampaignPermission,
  type CampaignId,
  type CharacterId,
  type CoinAmount,
  entryResolver,
  type Inventory,
  itemOfCampaignItem,
  payCoinsWithChange,
  type UserId,
  withInventory,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { type CopyChoice, needsSpells, receiveItem } from '../characters/inventoryChange';
import { referencedItems } from '../characters/referencedItems';
import { spellLookupFor } from '../characters/spellcastingContext';
import { type CompendiumDeps, visibleItems } from '../compendium/visibleCompendium';
import { CharacterNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';

export interface GiveItemInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly characterId: CharacterId;
  /** Aus der Schatzkammer (`2014:langschwert`) oder vom Abenteuer (`campaign:<id>`) */
  readonly itemId: string;
  /** Grundwaffe bzw. -rüstung eines magischen Gegenstands wie „Rüstung, +1“ */
  readonly baseItemId: string | null;
  readonly quantity: number;
  /** Sorte, Zauber einer Schriftrolle und gewürfelter Startbestand */
  readonly copy?: CopyChoice;
  /** Was der Charakter dafür bezahlt; null = geschenkt */
  readonly price: CoinAmount | null;
}

/** Die Spielleitung gibt einem Charakter ihres Abenteuers einen Gegenstand – direkt ins Inventar, mit der Marke „Neu“. */
export class GiveItem {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock; readonly ids: IdGenerator }) {}

  async execute(input: GiveItemInput): Promise<void> {
    // Die SL gibt auch eigenes Homebrew, das sie (noch) nicht geteilt hat; der Charakter behält es über die Kennung.
    const scope = { viewerId: input.actorId, campaignId: input.campaignId };
    const catalogItems = await visibleItems(this.deps, scope);
    const spellOf = await spellLookupFor(this.deps, { ...scope, needed: needsSpells(input.copy) });
    await this.deps.unitOfWork.run(async (repositories) => {
      const { campaigns, characters, campaignItems } = repositories;
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageItems');
      const character = await characters.findById(input.characterId);
      if (character === null || character.campaignId !== campaign.id) {
        throw new CharacterNotFoundError(input.characterId);
      }
      const [own, given] = await Promise.all([
        campaignItems.findByCampaign(campaign.id),
        referencedItems(repositories, [character]),
      ]);
      const items = new Map([...catalogItems, ...given, ...own.map(itemOfCampaignItem)].map((item) => [item.id, item]));
      const received = receiveItem(paid(character.inventory, input.price), input, {
        edition: character.edition,
        items,
        resolve: entryResolver((id) => items.get(id) ?? null, character.edition),
        ids: this.deps.ids,
        spellById: spellOf(character.edition),
      });
      await characters.save(withInventory(character, received, this.deps.clock.now()));
    });
  }
}

function paid(inventory: Inventory, price: CoinAmount | null): Inventory {
  return price === null || price.amount === 0
    ? inventory
    : { ...inventory, coins: payCoinsWithChange(inventory.coins, price) };
}
