import { assertCampaignPermission, type CampaignId, partyAfterTime, type UserId } from '@dnd/domain';
import { retryOnConflict } from '../encounters/encounterAccess';
import { changedHeroes, heroTopics } from '../encounters/liveTopics';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForMember } from './loadCampaignForMember';

export interface PassTimeInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  /** 1 Runde = 6 Sekunden, 10 Runden = 1 Minute */
  readonly rounds: number;
}

/**
 * Die SL trägt verstrichene Zeit ein. Es gibt keine Echtzeit: Außerhalb des Kampfes laufen Wirkungen nur so herunter.
 * Gespeichert wird nur, wer sich ändert; die Bögen laden per Ereignis neu.
 */
export class PassTime {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: PassTimeInput): Promise<void> {
    await retryOnConflict(() =>
      this.deps.unitOfWork.run(async ({ campaigns, characters, events }) => {
        const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
        assertCampaignPermission(campaign, input.actorId, 'trackTime');
        const heroes = await characters.findByCampaign(campaign.id);
        const after = partyAfterTime(heroes, { rounds: input.rounds, now: this.deps.clock.now() });
        const changed = changedHeroes(heroes, after);
        for (const hero of changed) {
          await characters.save(hero.after);
        }
        if (changed.length > 0) {
          await events.record(campaign.id, { topics: heroTopics(changed) });
        }
      }),
    );
  }
}
