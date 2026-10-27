import type { Route } from 'next';

const DEFAULT_PATH: Route = '/campaigns';

/** Verhindert Open Redirects: Nach dem Login geht es nur zu Pfaden innerhalb der App. */
export function safeRedirectPath(candidate: unknown): Route {
  if (typeof candidate !== 'string' || !isInternalPath(candidate)) {
    return DEFAULT_PATH;
  }
  return candidate as Route;
}

function isInternalPath(path: string): boolean {
  return path.startsWith('/') && !path.startsWith('//') && !path.startsWith('/\\');
}
