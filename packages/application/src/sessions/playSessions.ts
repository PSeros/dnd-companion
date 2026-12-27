import {
  asPlaySessionId,
  assertCampaignPermission,
  type CampaignId,
  createPlaySession,
  nextSessionNumber,
  type PlaySession,
  type PlaySessionContent,
  type PlaySessionId,
  playDateOf,
  revisePlaySession,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { ConcurrentModificationError, PlaySessionNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { PlaySessionSummary } from '../ports/playSessionRepository';
import type { ReadRepositories, UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';
import { type PlaySessionView, playSessionView } from './playSessionView';

interface PlaySessionTarget {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly id: PlaySessionId;
}

/** Neueste zuerst */
export class ListPlaySessions {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
  }): Promise<readonly PlaySessionSummary[]> {
    return this.deps.unitOfWork.read(async ({ campaigns, playSessions }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const sessions = await playSessions.summariesByCampaign(campaign.id);
      return sessions.toSorted((a, b) => b.number - a.number);
    });
  }
}

export class GetPlaySession {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly users: UserDirectory }) {}

  async execute(input: PlaySessionTarget): Promise<PlaySessionView> {
    const loaded = await this.deps.unitOfWork.read(
      async ({ campaigns, playSessions, sessionContributions, characters }) => {
        const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
        const session = await loadPlaySession(playSessions, input);
        const [contributions, heroes] = await Promise.all([
          sessionContributions.findBySession(session.id),
          characters.namesByCampaign(campaign.id),
        ]);
        return { campaign, session, contributions, heroes };
      },
    );
    const authors = await this.deps.users.findByIds(loaded.contributions.map((contribution) => contribution.authorId));
    return playSessionView(loaded.campaign, { ...loaded, authors, userId: input.actorId });
  }
}

/** Die Nummer vergibt der Server. Legen zwei gleichzeitig an, greift der eindeutige Index, und einer versucht es erneut. */
export class CreatePlaySession {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
  }): Promise<{ readonly id: PlaySessionId }> {
    return this.deps.unitOfWork.run(async ({ campaigns, playSessions, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const now = this.deps.clock.now();
      const session = createPlaySession(campaign, {
        id: asPlaySessionId(this.deps.ids.next()),
        actorId: input.actorId,
        number: nextSessionNumber(await playSessions.summariesByCampaign(campaign.id)),
        playedOn: playDateOf(now),
        now,
      });
      await playSessions.save(session);
      await events.record(campaign.id, { topics: ['sessions'] });
      return { id: session.id };
    });
  }
}

/** `version` ist der Stand, den der Benutzer bearbeitet hat: Wer zwischendurch gespeichert hat, wird nicht überschrieben. */
export class UpdatePlaySession {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(
    input: PlaySessionTarget & { readonly content: PlaySessionContent; readonly version: number },
  ): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, playSessions, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = await loadPlaySession(playSessions, input);
      if (stored.version !== input.version) {
        throw new ConcurrentModificationError('PlaySession', input.id);
      }
      await playSessions.save(
        revisePlaySession(campaign, stored, {
          actorId: input.actorId,
          content: input.content,
          now: this.deps.clock.now(),
        }),
      );
      await events.record(campaign.id, { topics: ['sessions'] });
    });
  }
}

/** Nimmt alle Beiträge mit, auch fremde private; deshalb darf das nur die Spielleitung. */
export class DeletePlaySession {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: PlaySessionTarget): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, playSessions, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageSessions');
      await playSessions.delete((await loadPlaySession(playSessions, input)).id);
      await events.record(campaign.id, { topics: ['sessions'] });
    });
  }
}

/** Sessions anderer Abenteuer verhalten sich wie nicht vorhandene. */
export async function loadPlaySession(
  repository: ReadRepositories['playSessions'],
  target: { readonly campaignId: CampaignId; readonly id: PlaySessionId },
): Promise<PlaySession> {
  const session = await repository.findById(target.id);
  if (session === null || session.campaignId !== target.campaignId) {
    throw new PlaySessionNotFoundError(target.id);
  }
  return session;
}
