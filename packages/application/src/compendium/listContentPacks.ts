import type { ContentPack } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { CompendiumDeps, CompendiumScope } from './visibleCompendium';

/** Inhaltspakete für den Quellenfilter; im Abenteuer nur die seiner Regelversion. */
export class ListContentPacks {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly scope: CompendiumScope }): Promise<readonly ContentPack[]> {
    const packs = await this.deps.catalog.packs();
    const { campaignId, viewerId } = input.scope;
    if (campaignId === undefined) {
      return packs;
    }
    const campaign = await this.deps.unitOfWork.read(({ campaigns }) =>
      loadCampaignForMember(campaigns, campaignId, viewerId),
    );
    return packs.filter((pack) => pack.edition === campaign.edition);
  }
}
