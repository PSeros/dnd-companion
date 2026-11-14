import type { Item } from '@dnd/domain';
import { headingDescriptions, weaponPropertyTexts } from '../items/equipmentDescriptions';
import { armorItem, type EquipmentContext, gearItem, packItem, weaponItem } from '../items/equipmentItems';
import { mergeMagicIntoMundane, withCuratedGear } from '../items/itemCollections';
import { parseMagicItems } from '../items/magicItems';
import type { StructuredDocument } from '../structured/structuredDocument';
import { SRD521_ARMOR, SRD521_GEAR, SRD521_PACKS, SRD521_TOOLS, SRD521_WEAPONS } from './curatedEquipment';
import { SRD521_GEAR_TEXT, SRD521_ITEM_TEXT } from './curatedItemTables';
import { SRD521_ITEM_MECHANICS } from './itemMechanics';

const SOURCE = 'srd521';
const EDITION = '2024';

/** Ausrüstung aus den kuratierten Tabellen; Beschreibungen, Eigenschaften und Meisterschaften stehen unter Überschriften. */
export function parseSrd521Items(document: StructuredDocument): Item[] {
  const equipment = document.heading('Ausrüstung', { level: 2 });
  const section = (title: string) => document.heading(title, { within: equipment, level: 3 });
  const weapons = section('Waffen');
  const context: EquipmentContext = {
    source: SOURCE,
    edition: EDITION,
    descriptions: headingDescriptions(
      document,
      [section('Werkzeug'), section('Abenteurerausrüstung')],
      SRD521_GEAR_TEXT,
    ),
    propertyTexts: weaponPropertyTexts(
      headingDescriptions(document, [document.heading('Eigenschaften', { within: weapons })]),
    ),
    masteryTexts: headingDescriptions(document, [document.heading('Meisterschaftseigenschaft', { within: weapons })]),
  };
  const mundane = mundaneItems(context);
  const magic = parseMagicItems(document, document.heading('Magische Gegenstände A–Z'), {
    source: SOURCE,
    edition: EDITION,
    mundane,
    curated: SRD521_ITEM_MECHANICS,
    text: SRD521_ITEM_TEXT,
  });
  return mergeMagicIntoMundane(mundane, magic);
}

/** Nichtmagische Ausrüstung aus den kuratierten Tabellen, mit Wirkung aus der Kuration */
function mundaneItems(context: EquipmentContext): Item[] {
  return withCuratedGear(
    [
      ...SRD521_WEAPONS.map((row) => weaponItem(row, context)),
      ...SRD521_ARMOR.map((row) => armorItem(row, context)),
      ...[...SRD521_GEAR, ...SRD521_TOOLS].map((row) => gearItem(row, context)),
      ...SRD521_PACKS.map((row) => packItem(row, context)),
    ],
    SRD521_ITEM_MECHANICS,
  );
}
