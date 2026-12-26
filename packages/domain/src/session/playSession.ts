import { type Campaign, requireRole } from '../campaign/campaign';
import { hasCampaignPermission } from '../campaign/campaignRole';
import { renameWikilinks } from '../content/wikilinks';
import type { CampaignId, CharacterId, PlaySessionId, UserId } from '../shared/ids';
import { bodyAfterEdit, bodySeenBy } from '../wiki/wikiContent';

export const MAX_SESSION_TITLE_LENGTH = 200;
export const MAX_IN_GAME_DAY_LENGTH = 40;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export interface PlaySessionContent {
  readonly title: string;
  /** Tag am echten Kalender, `JJJJ-MM-TT` */
  readonly playedOn: string;
  /** Tag im Spiel, frei geschrieben wie „9“ oder „9–10“ */
  readonly inGameDay: string;
  readonly heroIds: readonly CharacterId[];
  readonly recap: string;
  readonly report: string;
}

export interface PlaySession extends PlaySessionContent {
  readonly id: PlaySessionId;
  readonly campaignId: CampaignId;
  /** Fortlaufend je Abenteuer; bleibt auch, wenn eine frühere Session gelöscht wird */
  readonly number: number;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export class InvalidPlaySessionError extends Error {
  constructor(reason: string) {
    super(`Ungültige Session: ${reason}`);
    this.name = 'InvalidPlaySessionError';
  }
}

/** Jedes Mitglied darf eine Session anlegen. */
export function createPlaySession(
  campaign: Campaign,
  draft: {
    readonly id: PlaySessionId;
    readonly actorId: UserId;
    readonly number: number;
    readonly playedOn: string;
    readonly now: Date;
  },
): PlaySession {
  requireRole(campaign, draft.actorId);
  return {
    id: draft.id,
    campaignId: campaign.id,
    number: draft.number,
    title: '',
    playedOn: validDate(draft.playedOn),
    inGameDay: '',
    heroIds: [],
    recap: '',
    report: '',
    updatedAt: draft.now,
    version: 0,
  };
}

/** Der Spieltag am Tisch, nicht der auf dem Server: Eine Runde nach Mitternacht soll nicht auf gestern fallen. */
export function playDateOf(now: Date): string {
  return now.toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
}

export function nextSessionNumber(sessions: readonly Pick<PlaySession, 'number'>[]): number {
  return Math.max(0, ...sessions.map((session) => session.number)) + 1;
}

/**
 * Den Bericht darf jeder bearbeiten, den Rückblick nur die Spielleitung. Mitspieler speichern Texte ohne Geheimblöcke;
 * die vorhandenen bleiben erhalten.
 */
export function revisePlaySession(
  campaign: Campaign,
  session: PlaySession,
  draft: { readonly actorId: UserId; readonly content: PlaySessionContent; readonly now: Date },
): PlaySession {
  const role = requireRole(campaign, draft.actorId);
  return {
    ...session,
    title: validLength(draft.content.title, MAX_SESSION_TITLE_LENGTH),
    playedOn: validDate(draft.content.playedOn),
    inGameDay: validLength(draft.content.inGameDay, MAX_IN_GAME_DAY_LENGTH),
    heroIds: [...new Set(draft.content.heroIds)],
    recap: hasCampaignPermission(role, 'manageSessions')
      ? bodyAfterEdit(role, { stored: session.recap, edited: draft.content.recap })
      : session.recap,
    report: bodyAfterEdit(role, { stored: session.report, edited: draft.content.report }),
    updatedAt: draft.now,
  };
}

export function playSessionAsSeenBy(campaign: Campaign, session: PlaySession, userId: UserId): PlaySession {
  const role = requireRole(campaign, userId);
  return { ...session, recap: bodySeenBy(role, session.recap), report: bodySeenBy(role, session.report) };
}

/** Ändert die Links einer Session nach einer Umbenennung; null, wenn sie nichts davon enthält. */
export function playSessionWithRenamedLinks(
  session: PlaySession,
  change: { readonly rename: { readonly from: string; readonly to: string }; readonly now: Date },
): PlaySession | null {
  const recap = renameWikilinks(session.recap, change.rename);
  const report = renameWikilinks(session.report, change.rename);
  return recap === session.recap && report === session.report
    ? null
    : { ...session, recap, report, updatedAt: change.now };
}

function validDate(date: string): string {
  if (!ISO_DATE.test(date) || Number.isNaN(Date.parse(date))) {
    throw new InvalidPlaySessionError('Datum');
  }
  return date;
}

function validLength(text: string, maxLength: number): string {
  const trimmed = text.trim();
  if (trimmed.length > maxLength) {
    throw new InvalidPlaySessionError('Text zu lang');
  }
  return trimmed;
}
