import { SHEET_PARAM, SHEET_TABS } from '../sheet/sheetPresenter';

/** Der Inventar-Reiter mit geöffneter Gegenstandskarte; auf schmalen Bildschirmen springt der Anker zur Karte. */
export function inventoryHref(characterId: string, entryId: string): string {
  return `/characters/${characterId}?${SHEET_PARAM.tab}=${SHEET_TABS.inventory}&${SHEET_PARAM.item}=${entryId}#gegenstand`;
}

/** Der Inventar-Reiter ohne geöffnete Karte */
export function inventoryTabHref(characterId: string): string {
  return `/characters/${characterId}?${SHEET_PARAM.tab}=${SHEET_TABS.inventory}`;
}
