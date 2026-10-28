import {
  MAX_SPELL_LEVEL,
  SPELL_SCHOOLS,
  SPELLCASTING_CLASSES,
  type SpellcastingClass,
  type SpellFilter,
  type SpellSchool,
} from '@dnd/domain';
import { allParams, appendScope, firstParam, isOneOf, scopeFromParams, type SearchParamValues } from './urlParams';

export type { SearchParamValues } from './urlParams';

const PARAM = {
  query: 'q',
  levels: 'grad',
  schools: 'schule',
  classes: 'klasse',
  ritual: 'ritual',
  concentration: 'konzentration',
} as const;

/** URL → Filter. Unbekannte Werte werden verworfen, damit geteilte oder alte Links nicht kaputtgehen. */
export function spellFilterFromParams(params: SearchParamValues): SpellFilter {
  const query = firstParam(params[PARAM.query])?.trim();
  const levels = allParams(params[PARAM.levels]).map(Number).filter(isSpellLevel);
  const schools = allParams(params[PARAM.schools]).filter(isOneOf<SpellSchool>(SPELL_SCHOOLS));
  const classes = allParams(params[PARAM.classes]).filter(isOneOf<SpellcastingClass>(SPELLCASTING_CLASSES));
  return {
    ...(query ? { query } : {}),
    ...scopeFromParams(params),
    ...(levels.length > 0 ? { levels } : {}),
    ...(schools.length > 0 ? { schools } : {}),
    ...(classes.length > 0 ? { classes } : {}),
    ...(firstParam(params[PARAM.ritual]) === '1' ? { ritual: true } : {}),
    ...(firstParam(params[PARAM.concentration]) === '1' ? { concentration: true } : {}),
  };
}

/** Filter → URL-Parameter (für Links und router.replace). */
export function spellFilterToParams(filter: SpellFilter): URLSearchParams {
  const params = new URLSearchParams();
  const query = filter.query?.trim();
  if (query) params.set(PARAM.query, query);
  appendScope(params, filter);
  filter.levels?.forEach((level) => params.append(PARAM.levels, String(level)));
  filter.schools?.forEach((school) => params.append(PARAM.schools, school));
  filter.classes?.forEach((spellcastingClass) => params.append(PARAM.classes, spellcastingClass));
  if (filter.ritual) params.set(PARAM.ritual, '1');
  if (filter.concentration) params.set(PARAM.concentration, '1');
  return params;
}

function isSpellLevel(level: number): boolean {
  return Number.isInteger(level) && level >= 0 && level <= MAX_SPELL_LEVEL;
}
