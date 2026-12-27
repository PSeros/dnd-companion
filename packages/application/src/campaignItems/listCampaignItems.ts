import {
  type CampaignId,
  type CampaignItemId,
  hasCampaignPermission,
  isCampaignItemVisibleTo,
  requireRole,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { CampaignItemNotFoundError } from '../errors';
import type { UnitOfWork } from '../ports/unitOfWork';
import { type CampaignItemView, campaignItemView, loadCampaignItem } from './campaignItemView';

export interface CampaignItemList {
  readonly items: readonly CampaignItemView[];
  /** Die Spielleitung sieht auch Geheimes, legt an und gibt. */
  readonly managesItems: boolean;
}

/** Geheimes filtert schon der Server – Mitspieler bekommen es nie zu sehen. */
export class ListCampaignItems {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<CampaignItemList> {
    return this.deps.unitOfWork.read(async ({ campaigns, campaignItems }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const items = await campaignItems.findByCampaign(campaign.id);
      return {
        items: items
          .filter((item) => isCampaignItemVisibleTo(campaign, item, input.actorId))
          .map(campaignItemView)
          .sort((a, b) => a.item.name.localeCompare(b.item.name, 'de')),
        managesItems: hasCampaignPermission(requireRole(campaign, input.actorId), 'manageItems'),
      };
    });
  }
}

export class GetCampaignItem {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly id: CampaignItemId;
  }): Promise<CampaignItemView> {
    return this.deps.unitOfWork.read(async ({ campaigns, campaignItems }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const item = await loadCampaignItem(campaignItems, campaign, input.id);
      if (!isCampaignItemVisibleTo(campaign, item, input.actorId)) {
        throw new CampaignItemNotFoundError(input.id);
      }
      return campaignItemView(item);
    });
  }
}
