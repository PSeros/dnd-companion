import { type Campaign, type CampaignId, roleOf, type UserId } from '@dnd/domain';
import { CampaignNotFoundError } from '../errors';
import type { CampaignRepository } from '../ports/campaignRepository';

export async function loadCampaignForMember(
  campaigns: CampaignRepository,
  campaignId: CampaignId,
  userId: UserId,
): Promise<Campaign> {
  const campaign = await campaigns.findById(campaignId);
  if (campaign === null || roleOf(campaign, userId) === undefined) {
    throw new CampaignNotFoundError(campaignId);
  }
  return campaign;
}
