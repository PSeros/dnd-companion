import {
  asEncounterId,
  type CampaignId,
  EncounterError,
  type EncounterId,
  heroCombatant,
  recallEncounter,
  type UserId,
} from '@dnd/domain';
import { heroStatsOf } from '../campaigns/heroStats';
import { referencedContent } from '../characters/homebrewFeatures';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { IdGenerator } from '../ports/idGenerator';
import { loadCampaignForGameMaster, loadEncounterById } from './encounterAccess';

/** Holt einen gespeicherten Kampf auf den Tisch: mit den Helden von heute, und die Mitspieler tragen ihre Initiative ein. */
export class RecallEncounter {
  constructor(private readonly deps: CompendiumDeps & { readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly encounterId: EncounterId;
  }): Promise<void> {
    const { ids } = this.deps;
    await this.deps.unitOfWork.run(async (repositories) => {
      const { campaigns, encounters, events } = repositories;
      const campaign = await loadCampaignForGameMaster(campaigns, input.campaignId, input.actorId);
      if ((await encounters.findLive(campaign.id)) !== null) {
        throw new EncounterError('alreadyLive');
      }
      const { encounter: saved, heroes } = await loadEncounterById(repositories, input);
      const statsOf = await heroStatsOf(this.deps, { campaign, ...(await referencedContent(repositories, heroes)) });
      const combatants = heroes.flatMap((hero) => {
        const stats = statsOf(hero);
        return stats === null
          ? []
          : [heroCombatant({ id: ids.next(), characterId: hero.id, dexterity: stats.dexterity })];
      });
      await events.clear(campaign.id);
      await encounters.save(
        recallEncounter(saved, { id: asEncounterId(ids.next()), heroes: combatants, nextId: () => ids.next() }),
      );
      await events.record(campaign.id, { topics: 'everything' });
    });
  }
}
