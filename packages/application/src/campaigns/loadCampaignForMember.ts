import { type Campaign, type CampaignId, roleOf, type UserId } from '@dnd/domain';
import { CampaignNotFoundError } from '../errors';
import type { ReadRepositories } from '../ports/unitOfWork';

export async function loadCampaignForMember(
  campaigns: ReadRepositories['campaigns'],
  campaignId: CampaignId,
  userId: UserId,
): Promise<Campaign> {
  const campaign = await campaigns.findById(campaignId);
  if (campaign === null || roleOf(campaign, userId) === undefined) {
    throw new CampaignNotFoundError(campaignId);
  }
  return campaign;
}
