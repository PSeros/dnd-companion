'use client';

import { useEffect, useState } from 'react';

export type Loaded<T> =
  { readonly status: 'loading' } | { readonly status: 'failed' } | { readonly status: 'loaded'; readonly data: T };

/**
 * Lädt JSON, sobald die Komponente erscheint, und erneut, wenn sich `revision` ändert; bis dahin bleibt der alte Stand
 * stehen.
 */
export function useJson<T>(url: string, revision?: unknown): Loaded<T> {
  const [state, setState] = useState<Loaded<T>>({ status: 'loading' });
  useEffect(() => {
    const controller = new AbortController();
    const settle = (next: (current: Loaded<T>) => Loaded<T>) => {
      if (!controller.signal.aborted) {
        setState(next);
      }
    };
    fetchJson<T>(url, controller.signal).then(
      (data) => settle(() => ({ status: 'loaded', data })),
      () => settle((current) => (current.status === 'loaded' ? current : { status: 'failed' })),
    );
    return () => controller.abort();
  }, [url, revision]);
  return state;
}

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`${url}: ${response.status}`);
  }
  return (await response.json()) as T;
}
