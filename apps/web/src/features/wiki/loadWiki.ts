import 'server-only';
import {
  CampaignNotFoundError,
  type WikiPageSummary,
  WikiPageNotFoundError,
  type WikiPageView,
} from '@dnd/application';
import { wikilinkKey, wikilinkTargets, type WikiTemplate } from '@dnd/domain';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { loadLiveCursor } from '@/features/combat/live/loadLiveCursor';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { wikiLinkTargetHref, type WikiLinkTargets } from './wikiLinkTargets';
import { parseCampaignId, parseWikiPageId, parseWikiTemplateId } from './wikiParams';

/** Layout, Seite und Linkauflösung brauchen dieselbe Liste; einmal pro Request genügt. */
export const loadWikiPages = cache(async (rawCampaignId: string): Promise<readonly WikiPageSummary[]> => {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  await loadLiveCursor();
  return orNotFound(() => serverContainer().useCases.listWikiPages.execute({ actorId: user.id, campaignId }));
});

export async function loadWikiPage(rawCampaignId: string, rawPageId: string): Promise<WikiPageView> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  const id = parseWikiPageId(rawPageId) ?? notFound();
  await loadLiveCursor();
  return orNotFound(() => serverContainer().useCases.getWikiPage.execute({ actorId: user.id, campaignId, id }));
}

/** Wohin die Links einer Seite führen; was hier fehlt, gibt es für den Benutzer nicht. */
export function loadWikiLinkTargets(rawCampaignId: string, page: WikiPageView): Promise<WikiLinkTargets> {
  return loadLinkTargetsIn(rawCampaignId, [page.body, ...page.properties.map((property) => property.value)]);
}

/** Dasselbe für beliebige Texte, etwa Berichte und Beiträge einer Session */
export async function loadLinkTargetsIn(rawCampaignId: string, texts: readonly string[]): Promise<WikiLinkTargets> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  const resolved = await serverContainer().useCases.resolveWikiLinks.execute({
    actorId: user.id,
    campaignId,
    titles: wikilinkTargets(texts.join('\n')),
    pages: await loadWikiPages(rawCampaignId),
  });
  return Object.fromEntries(
    resolved.map(({ title, target }) => [wikilinkKey(title), wikiLinkTargetHref(rawCampaignId, target)]),
  );
}

export async function loadWikiTemplates(rawCampaignId: string): Promise<readonly WikiTemplate[]> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  await loadLiveCursor();
  return orNotFound(() => serverContainer().useCases.listWikiTemplates.execute({ actorId: user.id, campaignId }));
}

export async function loadWikiTemplate(rawCampaignId: string, rawTemplateId: string): Promise<WikiTemplate> {
  const id = parseWikiTemplateId(rawTemplateId) ?? notFound();
  const templates = await loadWikiTemplates(rawCampaignId);
  return templates.find((template) => template.id === id) ?? notFound();
}

async function orNotFound<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof CampaignNotFoundError || error instanceof WikiPageNotFoundError) {
      notFound();
    }
    throw error;
  }
}
