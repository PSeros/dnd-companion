import {
  asSessionContributionId,
  type AudienceChoice,
  type CampaignId,
  canDeleteSessionContribution,
  createSessionContribution,
  isVisibleTo,
  type PlaySessionId,
  reviseSessionContribution,
  type SessionContribution,
  type SessionContributionId,
  SessionContributionPermissionError,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { ConcurrentModificationError, SessionContributionNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { SessionContributionRepository } from '../ports/sessionContributionRepository';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadPlaySession } from './playSessions';

interface ContributionTarget {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly id: SessionContributionId;
}

export class AddSessionContribution {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly sessionId: PlaySessionId;
    readonly body: string;
    readonly audience: AudienceChoice;
  }): Promise<{ readonly id: SessionContributionId }> {
    return this.deps.unitOfWork.run(async ({ campaigns, playSessions, sessionContributions, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const session = await loadPlaySession(playSessions, { campaignId: campaign.id, id: input.sessionId });
      const contribution = createSessionContribution(campaign, {
        id: asSessionContributionId(this.deps.ids.next()),
        sessionId: session.id,
        actorId: input.actorId,
        body: input.body,
        audience: input.audience,
        now: this.deps.clock.now(),
      });
      await sessionContributions.save(contribution);
      await events.record(campaign.id, { topics: ['sessions'] });
      return { id: contribution.id };
    });
  }
}

export class UpdateSessionContribution {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(
    input: ContributionTarget & {
      readonly body: string;
      readonly audience: AudienceChoice;
      readonly version: number;
    },
  ): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, sessionContributions, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = await loadVisibleContribution(sessionContributions, input);
      if (stored.version !== input.version) {
        throw new ConcurrentModificationError('SessionContribution', input.id);
      }
      await sessionContributions.save(
        reviseSessionContribution(campaign, stored, {
          actorId: input.actorId,
          body: input.body,
          audience: input.audience,
          now: this.deps.clock.now(),
        }),
      );
      await events.record(campaign.id, { topics: ['sessions'] });
    });
  }
}

export class DeleteSessionContribution {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: ContributionTarget): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, sessionContributions, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = await loadVisibleContribution(sessionContributions, input);
      if (!canDeleteSessionContribution(campaign, stored, input.actorId)) {
        throw new SessionContributionPermissionError();
      }
      await sessionContributions.delete(stored.id);
      await events.record(campaign.id, { topics: ['sessions'] });
    });
  }
}

/** Fremde und verborgene Beiträge verhalten sich gleich: Ihre Existenz wird nicht verraten. */
async function loadVisibleContribution(
  repository: SessionContributionRepository,
  target: ContributionTarget,
): Promise<SessionContribution> {
  const contribution = await repository.findById(target.id);
  if (
    contribution === null ||
    contribution.campaignId !== target.campaignId ||
    !isVisibleTo(contribution, target.actorId)
  ) {
    throw new SessionContributionNotFoundError(target.id);
  }
  return contribution;
}
