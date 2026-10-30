import { type CampaignId, leaveCampaign, removeMember, type UserId } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForMember } from './loadCampaignForMember';

export interface RemoveMemberInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  /** Gleich actorId bedeutet: Abenteuer verlassen. */
  readonly memberId: UserId;
}

/** Wer das Abenteuer verlässt, nimmt seine Charaktere mit. */
export class RemoveMember {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: RemoveMemberInput): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, characters }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await campaigns.save(removeMember(campaign, input));
      const leaving = (await characters.findByCampaign(campaign.id)).filter(
        (character) => character.ownerId === input.memberId,
      );
      for (const character of leaving) {
        await characters.save(leaveCampaign(character, this.deps.clock.now()));
      }
    });
  }
}
