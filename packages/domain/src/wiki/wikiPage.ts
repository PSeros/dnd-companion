import { type Campaign, memberIdsOf, requireRole } from '../campaign/campaign';
import { type Audience, type AudienceChoice, isVisibleTo, validAudience } from '../content/visibility';
import { renameWikilinks, wikilinkTargets } from '../content/wikilinks';
import type { CampaignId, UserId, WikiPageId, WikiTemplateId } from '../shared/ids';
import {
  bodyAfterEdit,
  bodySeenBy,
  InvalidWikiContentError,
  newBody,
  validProperties,
  validTitle,
  type WikiProperty,
} from './wikiContent';
import { storedFieldsAfterEdit } from './wikiFields';

export const DEFAULT_WIKI_PAGE_TYPE = 'Sonstiges';

export interface WikiPageContent {
  readonly title: string;
  /** Frei wählbar, gruppiert den Baum; Vorlagen schlagen ihn nur vor. */
  readonly type: string;
  readonly parentId: WikiPageId | null;
  /** Von hier kommen die Felder des Steckbriefs; ohne Vorlage bleibt es bei denen, die die Seite hat. */
  readonly templateId: WikiTemplateId | null;
  readonly properties: readonly WikiProperty[];
  readonly body: string;
}

export interface WikiPage extends WikiPageContent, Audience {
  readonly id: WikiPageId;
  readonly campaignId: CampaignId;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export class WikiPagePermissionError extends Error {
  constructor() {
    super('Sichtbarkeit und Löschen stehen nur Verfasser oder Spielleitung zu');
    this.name = 'WikiPagePermissionError';
  }
}

export function createWikiPage(
  campaign: Campaign,
  draft: {
    readonly id: WikiPageId;
    readonly actorId: UserId;
    readonly content: WikiPageContent;
    readonly audience: AudienceChoice;
    readonly now: Date;
  },
): WikiPage {
  const role = requireRole(campaign, draft.actorId);
  return {
    id: draft.id,
    campaignId: campaign.id,
    authorId: draft.actorId,
    ...validAudience(draft.audience, { memberIds: memberIdsOf(campaign), authorId: draft.actorId }),
    ...validContent(draft.content),
    body: newBody(role, draft.content.body),
    updatedAt: draft.now,
    version: 0,
  };
}

/** Wer die Seite sehen darf, darf sie bearbeiten. Das prüft der Use Case, bevor er die Seite überhaupt lädt. */
export function reviseWikiPage(
  campaign: Campaign,
  page: WikiPage,
  draft: {
    readonly actorId: UserId;
    readonly content: WikiPageContent;
    /** Felder der gewählten Vorlage; null ohne Vorlage */
    readonly fields: readonly WikiProperty[] | null;
    readonly now: Date;
  },
): WikiPage {
  const role = requireRole(campaign, draft.actorId);
  const content = validContent(draft.content);
  return {
    ...page,
    ...content,
    properties: storedFieldsAfterEdit({ stored: page.properties, edited: content.properties, fields: draft.fields }),
    body: bodyAfterEdit(role, { stored: page.body, edited: draft.content.body }),
    updatedAt: draft.now,
  };
}

export function changeWikiPageAudience(
  campaign: Campaign,
  page: WikiPage,
  change: { readonly actorId: UserId; readonly audience: AudienceChoice; readonly now: Date },
): WikiPage {
  assertCanManageWikiPage(campaign, page, change.actorId);
  return {
    ...page,
    ...validAudience(change.audience, { memberIds: memberIdsOf(campaign), authorId: page.authorId }),
    updatedAt: change.now,
  };
}

/** Der Verfasser immer; die Spielleitung nur bei Seiten der Gruppe, Privates sieht sie gar nicht. */
export function canManageWikiPage(campaign: Campaign, page: WikiPage, userId: UserId): boolean {
  return page.authorId === userId || (requireRole(campaign, userId) === 'gm' && page.visibility === 'party');
}

export function assertCanManageWikiPage(campaign: Campaign, page: WikiPage, userId: UserId): void {
  if (!canManageWikiPage(campaign, page, userId)) {
    throw new WikiPagePermissionError();
  }
}

/** null = verborgen. Geheimblöcke sind danach für Mitspieler aus dem Text entfernt. */
export function wikiPageAsSeenBy(campaign: Campaign, page: WikiPage, userId: UserId): WikiPage | null {
  if (!isVisibleTo(page, userId)) {
    return null;
  }
  return { ...page, body: bodySeenBy(requireRole(campaign, userId), page.body) };
}

/** Alles, was die Seite verlinkt: Text und Steckbrief. */
export function wikiPageLinkTargets(page: WikiPage): readonly string[] {
  return wikilinkTargets([page.body, ...page.properties.map((property) => property.value)].join('\n'));
}

/** Ändert die Links einer Seite nach einer Umbenennung; null, wenn sie nichts davon enthält. */
export function withRenamedLinks(
  page: WikiPage,
  change: { readonly rename: { readonly from: string; readonly to: string }; readonly now: Date },
): WikiPage | null {
  const body = renameWikilinks(page.body, change.rename);
  const properties = page.properties.map((property) => ({
    key: property.key,
    value: renameWikilinks(property.value, change.rename),
  }));
  const unchanged =
    body === page.body && properties.every((property, i) => property.value === page.properties[i]?.value);
  return unchanged ? null : { ...page, body, properties, updatedAt: change.now };
}

/** Eine Seite darf nicht unter sich selbst hängen, auch nicht über Umwege. */
export function assertNoWikiPageCycle(
  pages: readonly WikiPage[],
  link: { readonly pageId: WikiPageId; readonly parentId: WikiPageId | null },
): void {
  const parents = new Map(pages.map((page) => [page.id, page.parentId]));
  const seen = new Set<WikiPageId>();
  for (let current = link.parentId; current !== null; current = parents.get(current) ?? null) {
    if (current === link.pageId || seen.has(current)) {
      throw new InvalidWikiContentError('Übergeordnete Seite');
    }
    seen.add(current);
  }
}

function validContent(content: WikiPageContent): Omit<WikiPageContent, 'body'> {
  return {
    title: validTitle(content.title),
    type: content.type.trim() === '' ? DEFAULT_WIKI_PAGE_TYPE : validTitle(content.type),
    parentId: content.parentId,
    templateId: content.templateId,
    properties: validProperties(content.properties),
  };
}
