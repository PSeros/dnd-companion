import { type Campaign, memberIdsOf, requireRole } from '../campaign/campaign';
import { type Audience, type AudienceChoice, isVisibleTo, validAudience } from '../content/visibility';
import { renameWikilinks } from '../content/wikilinks';
import type { CampaignId, PlaySessionId, SessionContributionId, UserId } from '../shared/ids';
import { bodyAfterEdit, bodySeenBy, InvalidWikiContentError, newBody } from '../wiki/wikiContent';

/** Was jemand zu einer Session beiträgt, mit eigener Sichtbarkeit; andere Beiträge stört das nicht. */
export interface SessionContribution extends Audience {
  readonly id: SessionContributionId;
  readonly campaignId: CampaignId;
  readonly sessionId: PlaySessionId;
  readonly body: string;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export class SessionContributionPermissionError extends Error {
  constructor() {
    super('Einen Beitrag ändert nur, wer ihn geschrieben hat');
    this.name = 'SessionContributionPermissionError';
  }
}

export function createSessionContribution(
  campaign: Campaign,
  draft: {
    readonly id: SessionContributionId;
    readonly sessionId: PlaySessionId;
    readonly actorId: UserId;
    readonly body: string;
    readonly audience: AudienceChoice;
    readonly now: Date;
  },
): SessionContribution {
  return {
    id: draft.id,
    campaignId: campaign.id,
    sessionId: draft.sessionId,
    authorId: draft.actorId,
    ...validAudience(draft.audience, { memberIds: memberIdsOf(campaign), authorId: draft.actorId }),
    body: nonEmpty(newBody(requireRole(campaign, draft.actorId), draft.body)),
    updatedAt: draft.now,
    version: 0,
  };
}

export function reviseSessionContribution(
  campaign: Campaign,
  contribution: SessionContribution,
  draft: {
    readonly actorId: UserId;
    readonly body: string;
    readonly audience: AudienceChoice;
    readonly now: Date;
  },
): SessionContribution {
  if (contribution.authorId !== draft.actorId) {
    throw new SessionContributionPermissionError();
  }
  const role = requireRole(campaign, draft.actorId);
  return {
    ...contribution,
    ...validAudience(draft.audience, { memberIds: memberIdsOf(campaign), authorId: contribution.authorId }),
    body: nonEmpty(bodyAfterEdit(role, { stored: contribution.body, edited: draft.body })),
    updatedAt: draft.now,
  };
}

/** Löschen darf der Verfasser und bei Beiträgen für die Gruppe auch die Spielleitung. */
export function canDeleteSessionContribution(
  campaign: Campaign,
  contribution: SessionContribution,
  userId: UserId,
): boolean {
  return (
    contribution.authorId === userId || (requireRole(campaign, userId) === 'gm' && contribution.visibility === 'party')
  );
}

/** null = verborgen. Auch die Spielleitung sieht Privates nur, wenn sie ausgewählt wurde. */
export function sessionContributionAsSeenBy(
  campaign: Campaign,
  contribution: SessionContribution,
  userId: UserId,
): SessionContribution | null {
  if (!isVisibleTo(contribution, userId)) {
    return null;
  }
  return { ...contribution, body: bodySeenBy(requireRole(campaign, userId), contribution.body) };
}

/** Ändert die Links eines Beitrags nach einer Umbenennung; null, wenn er nichts davon enthält. */
export function contributionWithRenamedLinks(
  contribution: SessionContribution,
  change: { readonly rename: { readonly from: string; readonly to: string }; readonly now: Date },
): SessionContribution | null {
  const body = renameWikilinks(contribution.body, change.rename);
  return body === contribution.body ? null : { ...contribution, body, updatedAt: change.now };
}

function nonEmpty(body: string): string {
  if (body.trim() === '') {
    throw new InvalidWikiContentError('Beitrag ohne Text');
  }
  return body;
}
