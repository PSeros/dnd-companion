import type { CustomItem } from './inventory';
import { InvalidInventoryEntryError } from './inventoryCommands';

const MAX_NAME_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 4000;
const MAX_WEIGHT_KG = 1000;
const MAX_CHARGES = 100;

/** Prüft einen eigenen Gegenstand und kürzt Leerraum; wirft bei unsinnigen Werten. */
export function validCustomItem(item: CustomItem): CustomItem {
  const name = item.name.trim();
  const description = item.description.trim();
  assert(name !== '' && name.length <= MAX_NAME_LENGTH, 'name');
  assert(description.length <= MAX_DESCRIPTION_LENGTH, 'description');
  assert(item.weight === null || (item.weight >= 0 && item.weight <= MAX_WEIGHT_KG), 'weight');
  assert(item.charges === null || isChargeCount(item.charges), 'charges');
  return { ...item, name, description };
}

function isChargeCount(charges: number): boolean {
  return Number.isInteger(charges) && charges >= 1 && charges <= MAX_CHARGES;
}

function assert(valid: boolean, field: string): void {
  if (!valid) {
    throw new InvalidInventoryEntryError(field);
  }
}
