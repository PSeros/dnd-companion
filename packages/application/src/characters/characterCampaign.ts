import { type CampaignId, type CharacterId, joinCampaign, leaveCampaign, type UserId } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnCharacter } from './loadOwnCharacter';

type Deps = { readonly unitOfWork: UnitOfWork; readonly clock: Clock };

/** Bringt den Charakter in ein Abenteuer; spielt er schon in einem anderen, wechselt er. */
export class AssignCharacterToCampaign {
  constructor(private readonly deps: Deps) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly campaignId: CampaignId;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters, campaigns }) => {
      const character = await loadOwnCharacter(characters, input);
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await characters.save(joinCampaign(character, campaign, { actorId: input.actorId, now: this.deps.clock.now() }));
    });
  }
}

export class UnassignCharacter {
  constructor(private readonly deps: Deps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      await characters.save(leaveCampaign(character, this.deps.clock.now()));
    });
  }
}
