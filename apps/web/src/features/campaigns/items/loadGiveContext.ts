import 'server-only';
import type { Edition } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { itemOptionsOf } from '../../characters/inventory/itemOptions';
import { campaignScope } from '../../compendium/compendiumScope';
import { loadCampaignHeroes } from '../loadCampaignHeroes';
import { heroOptions, treasuryRows } from './campaignItemRows';

/** Was die Spielleitung zum Geben braucht: Helden, die Schatzkammer und Grundlagen für magische Waffen */
export async function loadGiveContext(campaignId: string, edition: Edition) {
  const [items, { heroes }, t] = await Promise.all([
    serverContainer().useCases.searchItems.execute({ filter: { edition }, scope: await campaignScope(campaignId) }),
    loadCampaignHeroes(campaignId),
    getTranslations(),
  ]);
  return {
    treasury: treasuryRows(items, t),
    heroes: heroOptions(heroes),
    bases: itemOptionsOf(items, t).bases,
  };
}
