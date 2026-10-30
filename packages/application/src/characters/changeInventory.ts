import { type CharacterId, entryResolver, type UserId, withInventory } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { applyInventoryChange, type InventoryChange } from './inventoryChange';
import { loadOwnCharacter } from './loadOwnCharacter';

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
    const items = new Map((await this.deps.catalog.items()).map((item) => [item.id, item]));
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      const resolve = entryResolver((id) => items.get(id) ?? null, character.edition);
      const inventory = applyInventoryChange(character.inventory, input.change, {
        edition: character.edition,
        items,
        resolve,
        ids: this.deps.ids,
      });
      await characters.save(withInventory(character, inventory, this.deps.clock.now()));
    });
  }
}
