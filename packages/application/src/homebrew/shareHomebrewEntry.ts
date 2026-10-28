import { type CampaignId, type HomebrewId, shareHomebrewEntry, unshareHomebrewEntry, type UserId } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnHomebrewEntry } from './loadOwnHomebrewEntry';

export interface HomebrewSharing {
  readonly actorId: UserId;
  readonly id: HomebrewId;
  readonly campaignId: CampaignId;
}

export class ShareHomebrewEntry {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: HomebrewSharing): Promise<void> {
    await this.deps.unitOfWork.run(async ({ homebrew, campaigns }) => {
      const entry = await loadOwnHomebrewEntry(homebrew, input);
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await homebrew.save(shareHomebrewEntry(entry, { actorId: input.actorId, campaign }));
    });
  }
}

export class UnshareHomebrewEntry {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: HomebrewSharing): Promise<void> {
    await this.deps.unitOfWork.run(async ({ homebrew }) => {
      const entry = await loadOwnHomebrewEntry(homebrew, input);
      await homebrew.save(unshareHomebrewEntry(entry, input));
    });
  }
}
