import {
  type ContentSource,
  type Edition,
  isEdition,
  isPackSource,
  packIdOf,
  type PackSource,
  packSource,
} from '@dnd/domain';

/** Rohwerte aus Next.js `searchParams` (ein Wert oder mehrere). */
export type SearchParamValues = Readonly<Record<string, string | readonly string[] | undefined>>;

/** Dieselbe Form wie die `searchParams` einer Seite */
export function searchParamValues(searchParams: URLSearchParams): SearchParamValues {
  const values: Record<string, string[]> = {};
  searchParams.forEach((value, key) => (values[key] = [...(values[key] ?? []), value]));
  return values;
}

export function firstParam(value: string | readonly string[] | undefined): string | undefined {
  return typeof value === 'string' ? value : value?.[0];
}

export function allParams(value: string | readonly string[] | undefined): string[] {
  if (value === undefined) return [];
  return typeof value === 'string' ? [value] : [...value];
}

export function isOneOf<T extends string>(allowed: readonly T[]): (value: string) => value is T {
  return (value): value is T => (allowed as readonly string[]).includes(value);
}

/** Gemeinsame Parameter beider Kataloge: Regelversion und Quelle (SRD, Homebrew oder ein Inhaltspaket) */
export const SCOPE_PARAM = { edition: 'regeln', source: 'quelle' } as const;

export type SourceChoice = 'srd' | 'homebrew' | PackSource;

const SRD_SOURCES: readonly ContentSource[] = ['srd51', 'srd521'];

/** Pakete stehen mit ihrer Kennung in der URL („quelle=phb-2024“). */
const PACK_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function scopeFromParams(params: SearchParamValues): {
  edition?: Edition;
  sources?: readonly ContentSource[];
} {
  const edition = firstParam(params[SCOPE_PARAM.edition]);
  const sources = sourcesOf(choiceFromParam(firstParam(params[SCOPE_PARAM.source])));
  return {
    ...(edition !== undefined && isEdition(edition) ? { edition } : {}),
    ...(sources !== undefined ? { sources } : {}),
  };
}

function choiceFromParam(value: string | undefined): SourceChoice | undefined {
  if (value === 'srd' || value === 'homebrew') {
    return value;
  }
  return value !== undefined && PACK_ID.test(value) ? packSource(value) : undefined;
}

export function sourceChoiceOf(sources: readonly ContentSource[] | undefined): SourceChoice | undefined {
  if (sources?.includes('homebrew') === true) {
    return 'homebrew';
  }
  const pack = sources?.find(isPackSource);
  if (pack !== undefined) {
    return pack;
  }
  return sources !== undefined && sources.length > 0 ? 'srd' : undefined;
}

export function sourcesOf(choice: SourceChoice | undefined): readonly ContentSource[] | undefined {
  if (choice === undefined) {
    return undefined;
  }
  return choice === 'srd' ? SRD_SOURCES : [choice];
}

export function appendScope(
  params: URLSearchParams,
  filter: { readonly edition?: Edition; readonly sources?: readonly ContentSource[] },
): void {
  if (filter.edition !== undefined) params.set(SCOPE_PARAM.edition, filter.edition);
  const source = sourceChoiceOf(filter.sources);
  if (source !== undefined)
    params.set(SCOPE_PARAM.source, source === 'srd' || source === 'homebrew' ? source : packIdOf(source));
}
