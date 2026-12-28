'use server';

import type { CompendiumScope } from '@dnd/application';
import { asCampaignId } from '@dnd/domain';
import type { ReactNode } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { catalogPage } from './catalogPage';
import { type CatalogRequest, parseNextRows } from './catalogRequest';
import { FeatureRows } from './components/FeatureRows';
import { ItemRows } from './components/ItemRows';
import { MonsterRows } from './components/MonsterRows';
import { SpellRows } from './components/SpellRows';
import { featureFilterFromParams } from './featureFilterParams';
import { itemFilterFromParams } from './itemFilterParams';
import { monsterFilterFromParams } from './monsterFilterParams';
import { spellFilterFromParams } from './spellFilterParams';
import { searchParamValues } from './urlParams';

/** Die nächsten Zeilen einer Trefferliste, fertig gerendert wie die ersten auf der Seite */
export async function loadCatalogRowsAction(request: CatalogRequest, offset: number): Promise<ReactNode> {
  const user = await requireUser();
  const next = parseNextRows({ request, offset });
  if (next === null) {
    return null;
  }
  const { campaignId } = next.request;
  const scope = { viewerId: user.id, ...(campaignId === undefined ? {} : { campaignId: asCampaignId(campaignId) }) };
  return rowsOf(next.request, { scope, offset: next.offset });
}

async function rowsOf(
  request: CatalogRequest,
  page: { readonly scope: CompendiumScope; readonly offset: number },
): Promise<ReactNode> {
  const { useCases } = serverContainer();
  const { scope, offset } = page;
  const params = searchParamValues(new URLSearchParams(request.query));
  switch (request.kind) {
    case 'spell': {
      const spells = await useCases.searchSpells.execute({ scope, filter: spellFilterFromParams(params) });
      return <SpellRows spells={catalogPage(spells, offset)} campaignId={scope.campaignId} />;
    }
    case 'feature': {
      const { features } = await useCases.searchFeatures.execute({ scope, filter: featureFilterFromParams(params) });
      return <FeatureRows features={catalogPage(features, offset)} campaignId={scope.campaignId} />;
    }
    case 'item': {
      const items = await useCases.searchItems.execute({ scope, filter: itemFilterFromParams(params) });
      return <ItemRows items={catalogPage(items, offset)} />;
    }
    case 'monster': {
      const monsters = await useCases.searchMonsters.execute({ scope, filter: monsterFilterFromParams(params) });
      return <MonsterRows monsters={catalogPage(monsters, offset)} />;
    }
  }
}
