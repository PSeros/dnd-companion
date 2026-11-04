import {
  asCampaignItemId,
  assertCampaignPermission,
  type CampaignId,
  type CampaignItemId,
  createCampaignItem,
  type CustomItem,
  type ItemVisibility,
  reviseCampaignItem,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignItem } from './campaignItemView';

export interface CampaignItemInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly item: CustomItem;
  readonly visibility: ItemVisibility;
}

/** Nur die Spielleitung legt Gegenstände für ihr Abenteuer an. */
export class CreateCampaignItem {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: CampaignItemInput): Promise<{ readonly id: CampaignItemId }> {
    return this.deps.unitOfWork.run(async ({ campaigns, campaignItems }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const created = createCampaignItem(campaign, {
        id: asCampaignItemId(this.deps.ids.next()),
        actorId: input.actorId,
        item: input.item,
        visibility: input.visibility,
        now: this.deps.clock.now(),
      });
      await campaignItems.save(created);
      return { id: created.id };
    });
  }
}

/** Änderungen gelten auch für die Gegenstände, die Spieler schon bekommen haben. */
export class UpdateCampaignItem {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: CampaignItemInput & { readonly id: CampaignItemId }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, campaignItems }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const existing = await loadCampaignItem(campaignItems, campaign, input.id);
      await campaignItems.save(
        reviseCampaignItem(campaign, existing, {
          actorId: input.actorId,
          item: input.item,
          visibility: input.visibility,
          now: this.deps.clock.now(),
        }),
      );
    });
  }
}

/** Wer den Gegenstand schon hat, behält einen Eintrag mit seinem Namen. */
export class DeleteCampaignItem {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly id: CampaignItemId;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, campaignItems }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageItems');
      const existing = await loadCampaignItem(campaignItems, campaign, input.id);
      await campaignItems.delete(existing.id);
    });
  }
}
