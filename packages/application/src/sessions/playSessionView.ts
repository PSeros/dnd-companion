import {
  canDeleteSessionContribution,
  type Campaign,
  type Character,
  type CharacterId,
  hasCampaignPermission,
  type PlaySession,
  type PlaySessionId,
  playSessionAsSeenBy,
  requireRole,
  type SessionContribution,
  sessionContributionAsSeenBy,
  type SessionContributionId,
  type UserId,
  type Visibility,
} from '@dnd/domain';
import type { UserSummary } from '../ports/userDirectory';

export interface PlaySessionSummary {
  readonly id: PlaySessionId;
  readonly number: number;
  readonly title: string;
  readonly playedOn: string;
  readonly inGameDay: string;
}

export interface SessionHero {
  readonly id: CharacterId;
  readonly name: string;
}

export interface SessionContributionView {
  readonly id: SessionContributionId;
  readonly authorId: UserId;
  readonly authorName: string | null;
  readonly body: string;
  readonly visibility: Visibility;
  readonly sharedWith: readonly UserId[];
  readonly canEdit: boolean;
  readonly canDelete: boolean;
  readonly version: number;
}

export interface PlaySessionView extends PlaySessionSummary {
  readonly recap: string;
  readonly report: string;
  readonly heroIds: readonly CharacterId[];
  /** Alle Helden des Abenteuers; wer dabei war, steht in `heroIds`. */
  readonly heroes: readonly SessionHero[];
  readonly contributions: readonly SessionContributionView[];
  readonly canWriteRecap: boolean;
  readonly canDelete: boolean;
  readonly version: number;
}

export function playSessionSummary(session: PlaySession): PlaySessionSummary {
  return {
    id: session.id,
    number: session.number,
    title: session.title,
    playedOn: session.playedOn,
    inGameDay: session.inGameDay,
  };
}

export function playSessionView(
  campaign: Campaign,
  input: {
    readonly session: PlaySession;
    readonly contributions: readonly SessionContribution[];
    readonly characters: readonly Character[];
    readonly authors: readonly UserSummary[];
    readonly userId: UserId;
  },
): PlaySessionView {
  const { userId } = input;
  const session = playSessionAsSeenBy(campaign, input.session, userId);
  const canManage = hasCampaignPermission(requireRole(campaign, userId), 'manageSessions');
  return {
    ...playSessionSummary(session),
    recap: session.recap,
    report: session.report,
    heroIds: session.heroIds,
    heroes: input.characters.map((character) => ({ id: character.id, name: character.name })),
    contributions: input.contributions.flatMap((contribution) => {
      const seen = sessionContributionAsSeenBy(campaign, contribution, userId);
      return seen === null ? [] : [contributionView(campaign, seen, input)];
    }),
    canWriteRecap: canManage,
    canDelete: canManage,
    version: session.version,
  };
}

function contributionView(
  campaign: Campaign,
  contribution: SessionContribution,
  context: { readonly authors: readonly UserSummary[]; readonly userId: UserId },
): SessionContributionView {
  return {
    id: contribution.id,
    authorId: contribution.authorId,
    authorName: context.authors.find((author) => author.id === contribution.authorId)?.displayName ?? null,
    body: contribution.body,
    visibility: contribution.visibility,
    sharedWith: contribution.sharedWith,
    canEdit: contribution.authorId === context.userId,
    canDelete: canDeleteSessionContribution(campaign, contribution, context.userId),
    version: contribution.version,
  };
}
