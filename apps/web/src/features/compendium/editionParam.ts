import { type Edition, isEdition } from '@dnd/domain';
import { firstParam, SCOPE_PARAM, type SearchParamValues } from './urlParams';

/** Liest „?regeln=2024“; unbekannte Werte zählen als nicht angegeben. */
export function editionFromParams(params: SearchParamValues): Edition | undefined {
  const value = firstParam(params[SCOPE_PARAM.edition]);
  return value !== undefined && isEdition(value) ? value : undefined;
}
