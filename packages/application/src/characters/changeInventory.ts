import { type CharacterId, entryResolver, type UserId, withInventory } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { applyInventoryChange, type InventoryChange } from './inventoryChange';
import { loadOwnCharacter } from './loadOwnCharacter';
import { referencedItems } from './referencedItems';
import { visibleItems } from '../compendium/visibleCompendium';

export class ChangeInventory {
  constructor(
    private readonly deps: {
      readonly unitOfWork: UnitOfWork;
      readonly catalog: CompendiumCatalog;
      readonly clock: Clock;
      readonly ids: IdGenerator;
    },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: InventoryChange;
  }): Promise<void> {
    const catalogItems = await visibleItems(this.deps, { viewerId: input.actorId });
    await this.deps.unitOfWork.run(async (repositories) => {
      const character = await loadOwnCharacter(repositories.characters, input);
      const given = await referencedItems(repositories, [character]);
      const items = new Map([...catalogItems, ...given].map((item) => [item.id, item]));
      const resolve = entryResolver((id) => items.get(id) ?? null, character.edition);
      const inventory = applyInventoryChange(character.inventory, input.change, {
        edition: character.edition,
        items,
        resolve,
        ids: this.deps.ids,
      });
      await repositories.characters.save(withInventory(character, inventory, this.deps.clock.now()));
    });
  }
}
