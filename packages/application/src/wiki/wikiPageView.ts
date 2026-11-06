import {
  type Campaign,
  canManageWikiPage,
  isVisibleTo,
  type UserId,
  type Visibility,
  type WikiPage,
  type WikiPageId,
  type WikiProperty,
  wikilinkKey,
  wikiPageAsSeenBy,
  wikiPageFields,
  wikiPageLinkTargets,
  type WikiTemplate,
  type WikiTemplateId,
} from '@dnd/domain';
import { WikiPageNotFoundError } from '../errors';
import type { WikiPageRepository } from '../ports/wikiPageRepository';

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
  /** Ändert sich mit dem Bild, damit der Link zwischengespeichert werden darf; null ohne Bild */
  readonly imageVersion: number | null;
}

/** Alle Seiten, die der Benutzer sehen darf, mit gefiltertem Text. Alles Weitere rechnet nur noch hierüber. */
export function pagesSeenBy(campaign: Campaign, pages: readonly WikiPage[], userId: UserId): readonly WikiPage[] {
  const visible = pages.flatMap((page) => wikiPageAsSeenBy(campaign, page, userId) ?? []);
  const visibleIds = new Set(visible.map((page) => page.id));
  return visible.map((page) => ({
    ...page,
    parentId: page.parentId !== null && visibleIds.has(page.parentId) ? page.parentId : null,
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

export function wikiPageSummary(page: WikiPage): WikiPageSummary {
  return { id: page.id, title: page.title, type: page.type, parentId: page.parentId, visibility: page.visibility };
}

export function wikiPageView(
  campaign: Campaign,
  input: {
    readonly page: WikiPage;
    readonly visiblePages: readonly WikiPage[];
    readonly userId: UserId;
    readonly imageUpdatedAt: Date | null;
  },
): WikiPageView {
  const { page, userId } = input;
  return {
    ...wikiPageSummary(page),
    templateId: page.templateId,
    properties: page.properties,
    body: page.body,
    authorId: page.authorId,
    sharedWith: page.sharedWith,
    updatedAt: page.updatedAt,
    version: page.version,
    canManage: canManageWikiPage(campaign, page, userId),
    backlinks: input.visiblePages.filter((other) => linksTo(other, page)).map(wikiPageSummary),
    imageVersion: input.imageUpdatedAt?.getTime() ?? null,
  };
}

function linksTo(from: WikiPage, to: WikiPage): boolean {
  const key = wikilinkKey(to.title);
  return from.id !== to.id && wikiPageLinkTargets(from).some((target) => wikilinkKey(target) === key);
}

/** Fremde und verborgene Seiten verhalten sich gleich: Ihre Existenz wird nicht verraten. */
export async function loadVisibleWikiPage(
  repository: WikiPageRepository,
  target: { readonly campaign: Campaign; readonly id: WikiPageId; readonly userId: UserId },
): Promise<WikiPage> {
  const page = await repository.findById(target.id);
  if (page === null || page.campaignId !== target.campaign.id || !isVisibleTo(page, target.userId)) {
    throw new WikiPageNotFoundError(target.id);
  }
  return page;
}
