import { asPlaySessionId, asSessionContributionId, type PlaySessionId, type SessionContributionId } from '@dnd/domain';
import { z } from 'zod';

/** Kennungen aus der URL und aus Aktionen sind ungeprüfte Eingaben. */
export function parsePlaySessionId(id: string): PlaySessionId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asPlaySessionId(parsed.data) : null;
}

export function parseContributionId(id: string): SessionContributionId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asSessionContributionId(parsed.data) : null;
}

export const playSessionsHref = (campaignId: string): string => `/campaigns/${campaignId}/sessions`;
export const playSessionHref = (campaignId: string, sessionId: string): string =>
  `${playSessionsHref(campaignId)}/${sessionId}`;
export const editPlaySessionHref = (campaignId: string, sessionId: string): string =>
  `${playSessionHref(campaignId, sessionId)}/edit`;
