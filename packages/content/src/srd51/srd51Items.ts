import { contentId, type Item, NO_ITEM_MECHANICS, slugify } from '@dnd/domain';
import { runInDescriptions, weaponPropertyTexts } from '../items/equipmentDescriptions';
import { armorItem, type EquipmentContext, gearItem, packItem, weaponItem } from '../items/equipmentItems';
import { mergeMagicIntoMundane, withCuratedGear } from '../items/itemCollections';
import { parseMagicItems } from '../items/magicItems';
import type { StructuredDocument } from '../structured/structuredDocument';
import { SRD51_ARMOR, SRD51_GEAR, SRD51_PACKS, SRD51_TOOLS, SRD51_WEAPONS } from './curatedEquipment';
import { SRD51_ITEM_TEXT } from './curatedItemTables';
import { SRD51_ITEM_MECHANICS } from './itemMechanics';

const SOURCE = 'srd51';
const EDITION = '2014';

/** Ausrüstung aus den kuratierten Tabellen, Beschreibungen aus dem Text; magische Gegenstände aus „Magische Gegenstände“ */
export function parseSrd51Items(document: StructuredDocument): Item[] {
  const equipment = document.heading('Ausrüstung', { level: 2 });
  const section = (title: string) => document.body(document.heading(title, { within: equipment, level: 3 }));
  const descriptions = runInDescriptions([
    ...section('Rüstung'),
    ...section('Waffen'),
    ...section('Abenteurerausrüstung'),
    ...section('Werkzeuge'),
  ]);
  const context: EquipmentContext = {
    source: SOURCE,
    edition: EDITION,
    descriptions,
    propertyTexts: weaponPropertyTexts(descriptions),
    masteryTexts: new Map(),
  };
  const mundane = mundaneItems(context);
  const magic = parseMagicItems(document, document.heading('Magische Gegenstände', { level: 2 }), {
    source: SOURCE,
    edition: EDITION,
    mundane,
    curated: SRD51_ITEM_MECHANICS,
    text: SRD51_ITEM_TEXT,
  });
  return mergeMagicIntoMundane(mundane, magic.map(correctedName));
}

/** Im deutschen SRD 5.1 steht über dem Amulett der Gesundheit versehentlich „Anhänger der Gesundheit“. */
function correctedName(item: Item): Item {
  if (item.slug !== 'anhaenger-der-gesundheit' || !item.description.includes('Konstitutionswert')) {
    return item;
  }
  const name = 'Amulett der Gesundheit';
  const slug = slugify(name);
  const mechanics = SRD51_ITEM_MECHANICS[slug]?.mechanics ?? NO_ITEM_MECHANICS;
  return { ...item, id: contentId('2014', slug), slug, name, mechanics };
}

/** Nichtmagische Ausrüstung aus den kuratierten Tabellen, mit Wirkung aus der Kuration */
function mundaneItems(context: EquipmentContext): Item[] {
  return withCuratedGear(
    [
      ...SRD51_WEAPONS.map((row) => weaponItem(row, context)),
      ...SRD51_ARMOR.map((row) => armorItem(row, context)),
      ...[...SRD51_GEAR, ...SRD51_TOOLS].map((row) => gearItem(row, context)),
      ...SRD51_PACKS.map((row) => packItem(row, context)),
    ],
    SRD51_ITEM_MECHANICS,
  );
}
