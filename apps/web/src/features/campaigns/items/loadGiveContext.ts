import 'server-only';
import type { Edition } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { itemOptionsOf, scrollSpellOptionsOf } from '../../characters/inventory/itemOptions';
import { campaignScope } from '../../compendium/compendiumScope';
import { loadCampaignHeroes } from '../loadCampaignHeroes';
import { heroOptions, treasuryRows } from './campaignItemRows';

/**
 * Was die Spielleitung zum Geben braucht: Helden, die Schatzkammer, Grundlagen für magische Waffen und Zauber für
 * Schriftrollen
 */
export async function loadGiveContext(campaignId: string, edition: Edition) {
  const { searchItems, searchSpells } = serverContainer().useCases;
  const scope = await campaignScope(campaignId);
  const [items, spells, { heroes }, t] = await Promise.all([
    searchItems.execute({ filter: { edition }, scope }),
    searchSpells.execute({ filter: { edition }, scope }),
    loadCampaignHeroes(campaignId),
    getTranslations(),
  ]);
  return {
    treasury: treasuryRows(items, t),
    heroes: heroOptions(heroes),
    bases: itemOptionsOf(items, t).bases,
    scrollSpells: scrollSpellOptionsOf(spells),
  };
}
