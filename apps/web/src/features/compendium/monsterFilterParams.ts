import {
  challengeRatingText,
  CREATURE_SIZES,
  CREATURE_TYPES,
  type CreatureSize,
  type CreatureType,
  type MonsterFilter,
  MOVEMENT_FILTERS,
  type MovementFilter,
  parseChallengeRating,
} from '@dnd/domain';
import { allParams, appendScope, firstParam, isOneOf, scopeFromParams, type SearchParamValues } from './urlParams';

const PARAM = {
  query: 'q',
  types: 'typ',
  sizes: 'groesse',
  movements: 'bewegung',
  minChallenge: 'hg-ab',
  maxChallenge: 'hg-bis',
} as const;

/** URL → Filter. Unbekannte Werte werden verworfen, damit geteilte oder alte Links nicht kaputtgehen. */
export function monsterFilterFromParams(params: SearchParamValues): MonsterFilter {
  const query = firstParam(params[PARAM.query])?.trim();
  const types = allParams(params[PARAM.types]).filter(isOneOf<CreatureType>(CREATURE_TYPES));
  const sizes = allParams(params[PARAM.sizes]).filter(isOneOf<CreatureSize>(CREATURE_SIZES));
  const movements = allParams(params[PARAM.movements]).filter(isOneOf<MovementFilter>(MOVEMENT_FILTERS));
  const minChallenge = parseChallengeRating(firstParam(params[PARAM.minChallenge]) ?? '');
  const maxChallenge = parseChallengeRating(firstParam(params[PARAM.maxChallenge]) ?? '');
  return {
    ...(query ? { query } : {}),
    ...scopeFromParams(params),
    ...(types.length > 0 ? { types } : {}),
    ...(sizes.length > 0 ? { sizes } : {}),
    ...(movements.length > 0 ? { movements } : {}),
    ...(minChallenge === null ? {} : { minChallenge }),
    ...(maxChallenge === null ? {} : { maxChallenge }),
  };
}

/** Filter → URL-Parameter (für Links und router.replace); der Herausforderungsgrad steht wie im Regelwerk („1/4“). */
export function monsterFilterToParams(filter: MonsterFilter): URLSearchParams {
  const params = new URLSearchParams();
  const query = filter.query?.trim();
  if (query) params.set(PARAM.query, query);
  appendScope(params, filter);
  filter.types?.forEach((type) => params.append(PARAM.types, type));
  filter.sizes?.forEach((size) => params.append(PARAM.sizes, size));
  filter.movements?.forEach((movement) => params.append(PARAM.movements, movement));
  if (filter.minChallenge !== undefined) params.set(PARAM.minChallenge, challengeRatingText(filter.minChallenge));
  if (filter.maxChallenge !== undefined) params.set(PARAM.maxChallenge, challengeRatingText(filter.maxChallenge));
  return params;
}
