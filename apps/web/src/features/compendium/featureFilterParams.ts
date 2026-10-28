import {
  CHARACTER_CLASSES,
  type CharacterClass,
  FEAT_CATEGORIES,
  type FeatCategory,
  FEATURE_KINDS,
  type FeatureFilter,
  type FeatureKind,
} from '@dnd/domain';
import { allParams, appendScope, firstParam, isOneOf, scopeFromParams, type SearchParamValues } from './urlParams';

const PARAM = {
  query: 'q',
  kinds: 'art',
  classes: 'klasse',
  species: 'volk',
  origins: 'gruppe',
  featCategories: 'kategorie',
} as const;

/** Völker und Gruppen kommen aus den Daten (auch Homebrew) – nur leere und überlange Werte fallen weg. */
const MAX_NAME_LENGTH = 80;

function names(value: string | readonly string[] | undefined): string[] {
  return allParams(value)
    .map((name) => name.trim())
    .filter((name) => name !== '' && name.length <= MAX_NAME_LENGTH);
}

/** URL → Filter. Unbekannte Werte werden verworfen, damit geteilte oder alte Links nicht kaputtgehen. */
export function featureFilterFromParams(params: SearchParamValues): FeatureFilter {
  const query = firstParam(params[PARAM.query])?.trim();
  const kinds = allParams(params[PARAM.kinds]).filter(isOneOf<FeatureKind>(FEATURE_KINDS));
  const classes = allParams(params[PARAM.classes]).filter(isOneOf<CharacterClass>(CHARACTER_CLASSES));
  const species = names(params[PARAM.species]);
  const origins = names(params[PARAM.origins]);
  const featCategories = allParams(params[PARAM.featCategories]).filter(isOneOf<FeatCategory>(FEAT_CATEGORIES));
  return {
    ...(query ? { query } : {}),
    ...scopeFromParams(params),
    ...(kinds.length > 0 ? { kinds } : {}),
    ...(classes.length > 0 ? { classes } : {}),
    ...(species.length > 0 ? { species } : {}),
    ...(origins.length > 0 ? { origins } : {}),
    ...(featCategories.length > 0 ? { featCategories } : {}),
  };
}

export function featureFilterToParams(filter: FeatureFilter): URLSearchParams {
  const params = new URLSearchParams();
  const query = filter.query?.trim();
  if (query) params.set(PARAM.query, query);
  appendScope(params, filter);
  filter.kinds?.forEach((kind) => params.append(PARAM.kinds, kind));
  filter.classes?.forEach((characterClass) => params.append(PARAM.classes, characterClass));
  filter.species?.forEach((species) => params.append(PARAM.species, species));
  filter.origins?.forEach((origin) => params.append(PARAM.origins, origin));
  filter.featCategories?.forEach((category) => params.append(PARAM.featCategories, category));
  return params;
}
