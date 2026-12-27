import {
  type Campaign,
  canManageWikiPage,
  isVisibleTo,
  type PlaySession,
  type PlaySessionId,
  playSessionAsSeenBy,
  type SessionContribution,
  sessionContributionAsSeenBy,
  type UserId,
  type Visibility,
  type WikiPage,
  type WikiPageId,
  type WikiProperty,
  wikilinkKey,
  wikilinkTargets,
  wikiPageAsSeenBy,
  wikiPageFields,
  wikiPageLinkTargets,
  type WikiTemplate,
  type WikiTemplateId,
} from '@dnd/domain';
import { WikiPageNotFoundError } from '../errors';
import type { ReadRepositories } from '../ports/unitOfWork';
import type { WikiPageOutline } from '../ports/wikiPageRepository';

export interface WikiPageSummary {
  readonly id: WikiPageId;
  readonly title: string;
  readonly type: string;
  readonly parentId: WikiPageId | null;
  readonly visibility: Visibility;
}

export interface WikiPageView extends WikiPageSummary {
  readonly templateId: WikiTemplateId | null;
  readonly properties: readonly WikiProperty[];
  readonly body: string;
  readonly authorId: UserId;
  readonly sharedWith: readonly UserId[];
  readonly updatedAt: Date;
  readonly version: number;
  /** Sichtbarkeit ändern und löschen */
  readonly canManage: boolean;
  /** Sichtbare Seiten, die auf diese verlinken. Links aus Geheimblöcken zählen für Mitspieler nicht. */
  readonly backlinks: readonly WikiPageSummary[];
  /** Sessions, deren sichtbare Texte auf diese Seite verlinken */
  readonly sessionBacklinks: readonly WikiSessionBacklink[];
  /** Ändert sich mit dem Bild, damit der Link zwischengespeichert werden darf; null ohne Bild */
  readonly imageVersion: number | null;
}

export interface WikiSessionBacklink {
  readonly id: PlaySessionId;
  readonly number: number;
  readonly title: string;
}

/** Die Seiten, die der Benutzer sehen darf, mit gefiltertem Text. Alles Weitere rechnet nur noch hierüber. */
export function pagesSeenBy(campaign: Campaign, pages: readonly WikiPage[], userId: UserId): readonly WikiPage[] {
  return pages.flatMap((page) => wikiPageAsSeenBy(campaign, page, userId) ?? []);
}

/** Dasselbe ohne Texte; braucht alle Seiten des Abenteuers, damit nur verborgene Elternseiten wegfallen. */
export function summariesSeenBy(outlines: readonly WikiPageOutline[], userId: UserId): readonly WikiPageSummary[] {
  const visible = outlines.filter((page) => isVisibleTo(page, userId));
  const visibleIds = new Set(visible.map((page) => page.id));
  return visible.map((page) => ({
    id: page.id,
    title: page.title,
    type: page.type,
    parentId: page.parentId !== null && visibleIds.has(page.parentId) ? page.parentId : null,
    visibility: page.visibility,
  }));
}

/** Was der Steckbrief zeigt: die Felder der Vorlage mit den Werten der Seite. */
export function withTemplateFields(
  pages: readonly WikiPage[],
  templates: readonly WikiTemplate[],
): readonly WikiPage[] {
  const fields = new Map(templates.map((template) => [template.id, template.properties]));
  return pages.map((page) => ({
    ...page,
    properties: wikiPageFields(
      page.properties,
      page.templateId === null ? null : (fields.get(page.templateId) ?? null),
    ),
  }));
}

export function wikiPageView(
  campaign: Campaign,
  input: {
    readonly page: WikiPage;
    readonly summary: WikiPageSummary;
    readonly backlinks: readonly WikiPageSummary[];
    readonly userId: UserId;
    readonly imageUpdatedAt: Date | null;
    readonly sessionBacklinks: readonly WikiSessionBacklink[];
  },
): WikiPageView {
  const { page, userId } = input;
  return {
    ...input.summary,
    templateId: page.templateId,
    properties: page.properties,
    body: page.body,
    authorId: page.authorId,
    sharedWith: page.sharedWith,
    updatedAt: page.updatedAt,
    version: page.version,
    canManage: canManageWikiPage(campaign, page, userId),
    backlinks: input.backlinks,
    sessionBacklinks: input.sessionBacklinks,
    imageVersion: input.imageUpdatedAt?.getTime() ?? null,
  };
}

/** Was der Benutzer von einer Session lesen darf, zählt; so verraten geheime Links nichts. */
export function sessionsLinkingTo(
  campaign: Campaign,
  input: {
    readonly title: string;
    readonly sessions: readonly PlaySession[];
    readonly contributions: readonly SessionContribution[];
    readonly userId: UserId;
  },
): readonly WikiSessionBacklink[] {
  const key = wikilinkKey(input.title);
  return input.sessions
    .filter((session) => {
      const seen = playSessionAsSeenBy(campaign, session, input.userId);
      const texts = input.contributions
        .filter((contribution) => contribution.sessionId === session.id)
        .flatMap((contribution) => sessionContributionAsSeenBy(campaign, contribution, input.userId)?.body ?? []);
      const targets = wikilinkTargets([seen.recap, seen.report, ...texts].join('\n'));
      return targets.some((target) => wikilinkKey(target) === key);
    })
    .map((session) => ({ id: session.id, number: session.number, title: session.title }))
    .sort((a, b) => b.number - a.number);
}

export function linksTo(from: WikiPage, to: WikiPage): boolean {
  const key = wikilinkKey(to.title);
  return from.id !== to.id && wikiPageLinkTargets(from).some((target) => wikilinkKey(target) === key);
}

/** Fremde und verborgene Seiten verhalten sich gleich: Ihre Existenz wird nicht verraten. */
export async function loadVisibleWikiPage(
  repository: ReadRepositories['wikiPages'],
  target: { readonly campaign: Campaign; readonly id: WikiPageId; readonly userId: UserId },
): Promise<WikiPage> {
  const page = await repository.findById(target.id);
  if (page === null || page.campaignId !== target.campaign.id || !isVisibleTo(page, target.userId)) {
    throw new WikiPageNotFoundError(target.id);
  }
  return page;
}
