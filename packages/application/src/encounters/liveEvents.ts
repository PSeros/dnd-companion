import type { CampaignId, UserId } from '@dnd/domain';
import type { EventFeed, LiveNews } from '../ports/eventFeed';
import type { UnitOfWork } from '../ports/unitOfWork';

/** Welche Abenteuer eine Live-Verbindung beobachten darf; beim Verbindungsaufbau geprüft. */
export class ListLiveCampaigns {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly CampaignId[]> {
    const campaigns = await this.deps.unitOfWork.read(({ campaigns }) => campaigns.findByMember(input.actorId));
    return campaigns.map((campaign) => campaign.id);
  }
}

export class LatestCampaignEvent {
  constructor(private readonly deps: { readonly eventFeed: EventFeed }) {}

  execute(input: { readonly campaignIds: readonly CampaignId[] }): Promise<number> {
    return this.deps.eventFeed.latestEventId(input.campaignIds);
  }
}

/** Der Stand, bevor eine Seite ihre Daten lädt: Was danach geschieht, lädt sie nach. */
export class GetLiveCursor {
  constructor(private readonly deps: { readonly eventFeed: EventFeed }) {}

  execute(input: { readonly actorId: UserId }): Promise<number> {
    return this.deps.eventFeed.latestEventIdFor(input.actorId);
  }
}

export class CampaignNewsSince {
  constructor(private readonly deps: { readonly eventFeed: EventFeed }) {}

  execute(input: { readonly campaignIds: readonly CampaignId[]; readonly after: number }): Promise<LiveNews | null> {
    return this.deps.eventFeed.newsSince(input.campaignIds, input.after);
  }
}
