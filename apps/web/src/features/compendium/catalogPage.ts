/** So viele Treffer rendert der Server auf einmal; die nächsten kommen beim Herunterscrollen. */
export const CATALOG_PAGE_SIZE = 50;

export function catalogPage<T>(entries: readonly T[], offset: number): readonly T[] {
  return entries.slice(offset, offset + CATALOG_PAGE_SIZE);
}
