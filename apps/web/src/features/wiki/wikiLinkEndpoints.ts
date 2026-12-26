import 'server-only';
import {
  CampaignNotFoundError,
  type CompendiumHit,
  type WikiLinkResolution,
  WikiPageNotFoundError,
} from '@dnd/application';
import type { CampaignId, Edition, UserId } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import type { CompendiumTarget } from '@/features/compendium/compendiumLinks';
import { loadModel } from '@/features/compendium/ruleTooltipEndpoint';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import type { WikilinkSuggestion } from './editor/wikilinkCompletion';
import type { WikilinkPreview } from './editor/wikilinkHover';
import { wikiLinkTargetHref } from './wikiLinkTargets';
import { parseCampaignId } from './wikiParams';

const EMPTY_RULE_SEARCH: readonly WikilinkSuggestion[] = [];
const MAX_RULE_SUGGESTIONS = 8;

/** Vorschau für einen Link. Der Server entscheidet, was der Benutzer sehen darf; sonst antwortet er wie bei „gibt es nicht“. */
export async function wikiLinkPreview(request: Request, rawCampaignId: string): Promise<Response> {
  const user = await currentUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const title = new URL(request.url).searchParams.get('title');
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (campaignId === null || title === null) {
    return notFound();
  }
  try {
    const { listWikiPages, resolveWikiLinks } = serverContainer().useCases;
    const viewer = { actorId: user.id, campaignId };
    const pages = await listWikiPages.execute(viewer);
    const [resolved] = await resolveWikiLinks.execute({ ...viewer, titles: [title], pages });
    return resolved === undefined ? notFound() : Response.json(await toPreview(viewer, resolved));
  } catch (error) {
    if (error instanceof CampaignNotFoundError || error instanceof WikiPageNotFoundError) {
      return notFound();
    }
    throw error;
  }
}

export async function wikiLinkRules(request: Request, rawCampaignId: string): Promise<Response> {
  const user = await currentUser();
  const campaignId = parseCampaignId(rawCampaignId);
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (campaignId === null) {
    return Response.json(EMPTY_RULE_SEARCH);
  }
  try {
    const [t, hits] = await Promise.all([
      getTranslations('wiki'),
      serverContainer().useCases.searchCompendium.execute({
        scope: { viewerId: user.id, campaignId },
        query: new URL(request.url).searchParams.get('q') ?? '',
        limit: MAX_RULE_SUGGESTIONS,
      }),
    ]);
    return Response.json(hits.map((hit: CompendiumHit) => ({ title: hit.name, detail: t('rule') })));
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
      return Response.json(EMPTY_RULE_SEARCH);
    }
    throw error;
  }
}

interface Viewer {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
}

async function toPreview(viewer: Viewer, { target }: WikiLinkResolution): Promise<WikilinkPreview> {
  if (target.kind === 'rule') {
    return rulePreview(viewer, target);
  }
  return {
    title: target.title,
    subtitle: target.type,
    excerpt: await serverContainer().useCases.getWikiPageExcerpt.execute({ ...viewer, id: target.id }),
    href: wikiLinkTargetHref(viewer.campaignId, target),
  };
}

async function rulePreview(
  { actorId, campaignId }: Viewer,
  rule: {
    readonly ruleKind: CompendiumTarget['kind'];
    readonly slug: string;
    readonly name: string;
    readonly edition: Edition;
  },
): Promise<WikilinkPreview> {
  const t = await getTranslations('wiki');
  const model = await loadModel({
    scope: { viewerId: actorId, campaignId },
    kind: rule.ruleKind,
    slug: rule.slug,
    edition: rule.edition,
  });
  return {
    title: rule.name,
    subtitle: model?.subtitle ?? t('rule'),
    excerpt: model?.excerpt ?? '',
    href: wikiLinkTargetHref(campaignId, { kind: 'rule', ...rule }),
  };
}

function notFound(): Response {
  return Response.json({ error: 'not found' }, { status: 404 });
}
