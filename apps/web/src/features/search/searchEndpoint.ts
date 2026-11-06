import 'server-only';
import { CampaignNotFoundError, type CompendiumScope } from '@dnd/application';
import { asCampaignId, matchesSearch, type UserId } from '@dnd/domain';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import { CAMPAIGN_PARAM, type SearchResults } from './searchResults';

const MAX_CAMPAIGNS = 5;
const MAX_HITS = 8;

export async function search(request: Request): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const params = new URL(request.url).searchParams;
  const query = params.get('q') ?? '';
  const campaignId = z.uuid().safeParse(params.get(CAMPAIGN_PARAM));
  const scope = scopeOf(user.id, campaignId.success ? campaignId.data : undefined);
  const [hits, campaigns, content] = await Promise.all([
    searchCompendium(query, scope),
    serverContainer().useCases.listMyCampaigns.execute({ actorId: user.id }),
    serverContainer().useCases.searchCampaignContent.execute({
      actorId: user.id,
      query,
      ...(scope.campaignId === undefined ? {} : { campaignId: scope.campaignId }),
    }),
  ]);
  const results: SearchResults = {
    campaigns: campaigns
      .filter((campaign) => query.trim() !== '' && matchesSearch(campaign.name, query))
      .slice(0, MAX_CAMPAIGNS)
      .map((campaign) => ({ id: campaign.id, name: campaign.name })),
    content,
    hits,
  };
  return Response.json(results);
}

function scopeOf(viewerId: UserId, campaignId: string | undefined): CompendiumScope {
  return campaignId === undefined ? { viewerId } : { viewerId, campaignId: asCampaignId(campaignId) };
}

/** Wer nicht (mehr) Mitglied ist, sucht einfach global – die Palette soll nie mit einem Fehler enden. */
async function searchCompendium(query: string, scope: CompendiumScope) {
  const { searchCompendium: useCase } = serverContainer().useCases;
  try {
    return await useCase.execute({ scope, query, limit: MAX_HITS });
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
      return useCase.execute({ scope: { viewerId: scope.viewerId }, query, limit: MAX_HITS });
    }
    throw error;
  }
}
