import type { CuratedItems } from '../items/itemMechanics';
import { curatedItemsFor } from '../items/itemTables';

/** Was die App an Gegenständen des SRD 5.1 rechnet, nach Kennung; alles andere bleibt Text. */
export const SRD51_ITEM_MECHANICS: CuratedItems = curatedItemsFor('srd51');
