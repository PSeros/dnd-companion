import type { CuratedItems } from '../items/itemMechanics';
import { curatedItemsFor } from '../items/itemTables';

/** Was die App an Gegenständen des SRD 5.2.1 rechnet, nach Kennung; alles andere bleibt Text. */
export const SRD521_ITEM_MECHANICS: CuratedItems = curatedItemsFor('srd521');
