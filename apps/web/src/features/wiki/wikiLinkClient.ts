import type { WikilinkSuggestion } from './editor/wikilinkCompletion';
import type { WikilinkPreview } from './editor/wikilinkHover';

const previews = new Map<string, Promise<WikilinkPreview | null>>();

/** Fehlt die Seite (404) oder das Netz, gibt es einfach keine Vorschau; wer schreibt, soll davon nichts merken. */
export function loadWikiLinkPreview(campaignId: string, title: string): Promise<WikilinkPreview | null> {
  const key = `${campaignId}/${title}`;
  const known = previews.get(key);
  if (known !== undefined) {
    return known;
  }
  const request = getJson<WikilinkPreview>(
    `/api/campaigns/${campaignId}/wiki/preview?title=${encodeURIComponent(title)}`,
  );
  previews.set(key, request);
  // Seiten ändern sich beim Schreiben; die Vorschau bleibt daher nur kurz gültig.
  setTimeout(() => previews.delete(key), 30_000);
  return request;
}

export async function searchWikiLinkRules(campaignId: string, query: string): Promise<readonly WikilinkSuggestion[]> {
  const url = `/api/campaigns/${campaignId}/wiki/rules?q=${encodeURIComponent(query)}`;
  return (await getJson<readonly WikilinkSuggestion[]>(url)) ?? [];
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url);
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}
