import { ITEM_CATEGORIES, ITEM_RARITIES, type ItemCategory, type ItemFilter, type ItemRarity } from '@dnd/domain';
import { allParams, appendScope, firstParam, isOneOf, scopeFromParams, type SearchParamValues } from './urlParams';

const PARAM = {
  query: 'q',
  categories: 'art',
  rarities: 'seltenheit',
  magic: 'magie',
  attunement: 'einstimmung',
} as const;

/** URL → Filter. Unbekannte Werte werden verworfen, damit geteilte oder alte Links nicht kaputtgehen. */
export function itemFilterFromParams(params: SearchParamValues): ItemFilter {
  const query = firstParam(params[PARAM.query])?.trim();
  const categories = allParams(params[PARAM.categories]).filter(isOneOf<ItemCategory>(ITEM_CATEGORIES));
  const rarities = allParams(params[PARAM.rarities]).filter(isOneOf<ItemRarity>(ITEM_RARITIES));
  const magic = firstParam(params[PARAM.magic]);
  return {
    ...(query ? { query } : {}),
    ...scopeFromParams(params),
    ...(categories.length > 0 ? { categories } : {}),
    ...(rarities.length > 0 ? { rarities } : {}),
    ...(magic === 'ja' ? { magic: true } : magic === 'nein' ? { magic: false } : {}),
    ...(firstParam(params[PARAM.attunement]) === '1' ? { attunement: true } : {}),
  };
}

/** Filter → URL-Parameter (für Links und router.replace). */
export function itemFilterToParams(filter: ItemFilter): URLSearchParams {
  const params = new URLSearchParams();
  const query = filter.query?.trim();
  if (query) params.set(PARAM.query, query);
  appendScope(params, filter);
  filter.categories?.forEach((category) => params.append(PARAM.categories, category));
  filter.rarities?.forEach((rarity) => params.append(PARAM.rarities, rarity));
  if (filter.magic !== undefined) params.set(PARAM.magic, filter.magic ? 'ja' : 'nein');
  if (filter.attunement) params.set(PARAM.attunement, '1');
  return params;
}
