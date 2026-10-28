'use client';

import type { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState, useTransition } from 'react';
import type { SearchParamValues } from './urlParams';

/**
 * Der Filter lebt in der URL – so lassen sich Ansichten teilen und der Server rendert die Treffer.
 * Lokal wird er sofort aktualisiert, damit schnelle Klicks nicht auf einem veralteten URL-Stand aufbauen.
 */
export function useUrlFilter<F>(codec: {
  readonly fromParams: (params: SearchParamValues) => F;
  readonly toParams: (filter: F) => URLSearchParams;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const urlKey = searchParams.toString();
  const [filter, setFilter] = useState(() => codec.fromParams(valuesOf(searchParams)));
  const [syncedUrlKey, setSyncedUrlKey] = useState(urlKey);
  if (urlKey !== syncedUrlKey) {
    setSyncedUrlKey(urlKey);
    setFilter(codec.fromParams(valuesOf(searchParams)));
  }
  const update = (next: F) => {
    setFilter(next);
    const query = codec.toParams(next).toString();
    startTransition(() => router.replace(`${pathname}${query === '' ? '' : `?${query}`}` as Route, { scroll: false }));
  };
  return { filter, update, pending };
}

function valuesOf(searchParams: URLSearchParams): SearchParamValues {
  const values: Record<string, string[]> = {};
  searchParams.forEach((value, key) => (values[key] = [...(values[key] ?? []), value]));
  return values;
}

export function toggle<T>(values: readonly T[] | undefined, value: T): T[] {
  const current = values ?? [];
  return current.includes(value) ? current.filter((existing) => existing !== value) : [...current, value];
}
