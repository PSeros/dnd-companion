import type { Item } from '@dnd/domain';
import type { CuratedItems } from './itemMechanics';

/**
 * Manche Gegenstände stehen in der Ausrüstung und unter den magischen Gegenständen (Heiltrank). Dann gilt der magische
 * Eintrag; Kosten und Gewicht, die er nicht nennt, kommen aus der Ausrüstungstabelle.
 */
export function mergeMagicIntoMundane(mundane: readonly Item[], magic: readonly Item[]): Item[] {
  const magicBySlug = new Map(magic.map((item) => [item.slug, item]));
  const merged = mundane.map((item) => {
    const counterpart = magicBySlug.get(item.slug);
    return counterpart === undefined
      ? item
      : { ...counterpart, cost: counterpart.cost ?? item.cost, weight: counterpart.weight ?? item.weight };
  });
  const mundaneSlugs = new Set(mundane.map((item) => item.slug));
  return withPackWeights([...merged, ...magic.filter((item) => !mundaneSlugs.has(item.slug))]).sort((a, b) =>
    a.name.localeCompare(b.name, 'de'),
  );
}

/** Ein Ausrüstungspaket wiegt so viel wie sein Inhalt. */
function withPackWeights(items: readonly Item[]): Item[] {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return items.map((item) => {
    if (item.contents.length === 0) {
      return item;
    }
    const weight = item.contents.reduce(
      (sum, content) => sum + (bySlug.get(content.slug)?.weight ?? 0) * content.quantity,
      0,
    );
    return { ...item, weight: Math.round(weight * 100) / 100 };
  });
}

/** Nichtmagische Ausrüstung mit Wirkung (Gegengift, Heilerausrüstung): Mechanik und Ladungen aus der Kuration */
export function withCuratedGear(mundane: readonly Item[], curated: CuratedItems): Item[] {
  return mundane.map((item) => {
    const entry = curated[item.slug];
    if (entry === undefined) {
      return item;
    }
    return {
      ...item,
      mechanics: entry.mechanics ?? item.mechanics,
      charges: entry.charges === undefined ? item.charges : entry.charges,
    };
  });
}
