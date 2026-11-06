import 'server-only';
import { CampaignNotFoundError, type CompendiumHit, type WikiLinkResolution } from '@dnd/application';
import type { Edition } from '@dnd/domain';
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
    const [resolved] = await serverContainer().useCases.resolveWikiLinks.execute({
      actorId: user.id,
      campaignId,
      titles: [title],
    });
    const preview = resolved === undefined ? null : await toPreview(rawCampaignId, resolved, user.id);
    return preview === null ? notFound() : Response.json(preview);
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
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

async function toPreview(
  campaignId: string,
  { target }: WikiLinkResolution,
  viewerId: Parameters<typeof loadModel>[0]['scope']['viewerId'],
): Promise<WikilinkPreview | null> {
  if (target.kind === 'page') {
    return {
      title: target.title,
      subtitle: target.type,
      excerpt: target.excerpt,
      href: wikiLinkTargetHref(campaignId, target),
    };
  }
  return rulePreview(campaignId, target, viewerId);
}

async function rulePreview(
  campaignId: string,
  rule: {
    readonly ruleKind: CompendiumTarget['kind'];
    readonly slug: string;
    readonly name: string;
    readonly edition: Edition;
  },
  viewerId: Parameters<typeof loadModel>[0]['scope']['viewerId'],
): Promise<WikilinkPreview> {
  const t = await getTranslations('wiki');
  const model = await loadModel({
    scope: { viewerId, campaignId: parseCampaignId(campaignId) ?? undefined },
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
