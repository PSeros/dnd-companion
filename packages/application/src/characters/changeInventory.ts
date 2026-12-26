import {
  type CharacterId,
  entryResolver,
  type UserId,
  withInventory,
  withoutInactiveItemToggles,
  withState,
} from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { applyInventoryChange, type InventoryChange } from './inventoryChange';
import { spellLookupOf } from './spellcastingContext';
import { loadOwnCharacter } from './loadOwnCharacter';
import { referencedItems } from './referencedItems';
import { visibleCompendium } from '../compendium/visibleCompendium';

/** Was abgelegt, eingepackt oder entfernt wird, schaltet seine Schalter ab (Flammenzunge). */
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
    const { change } = input;
    const { items: catalogItems, spells } = await visibleCompendium(this.deps, { viewerId: input.actorId });
    await this.deps.unitOfWork.run(async (repositories) => {
      const character = await loadOwnCharacter(repositories.characters, input);
      const given = await referencedItems(repositories, [character]);
      const items = new Map([...catalogItems, ...given].map((item) => [item.id, item]));
      const resolve = entryResolver((id) => items.get(id) ?? null, character.edition);
      const inventory = applyInventoryChange(character.inventory, change, {
        edition: character.edition,
        items,
        resolve,
        ids: this.deps.ids,
        spellById: spellLookupOf(spells)(character.edition),
      });
      const now = this.deps.clock.now();
      const state = withoutInactiveItemToggles(character.state, inventory, resolve);
      await repositories.characters.save(withState(withInventory(character, inventory, now), state, now));
    });
  }
}
