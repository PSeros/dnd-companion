import 'server-only';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { forEdition } from '../editionRequest';
import { itemOptionsOf, scrollSpellOptionsOf, type Treasury } from './itemOptions';

/** Die Schatzkammer einer Regelversion samt eigenem und geteiltem Homebrew, dazu die Zauber für Schriftrollen */
export async function getTreasury(request: Request): Promise<Response> {
  return forEdition(request, async ({ viewerId, edition }) => {
    const { searchItems, searchSpells } = serverContainer().useCases;
    const input = { scope: { viewerId }, filter: { edition } };
    const [t, items, spells] = await Promise.all([
      getTranslations(),
      searchItems.execute(input),
      searchSpells.execute(input),
    ]);
    const treasury: Treasury = { ...itemOptionsOf(items, t), scrollSpells: scrollSpellOptionsOf(spells) };
    return Response.json(treasury, { headers: { 'Cache-Control': 'private, no-store' } });
  });
}
