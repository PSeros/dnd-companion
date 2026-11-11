import type { ChoiceDemand, ChoicePick, FeatureSelection } from '@dnd/domain';

/** Wie viele es sein müssen: so viele wie erlaubt, höchstens so viele, wie es gibt */
export function requiredPicks(demand: ChoiceDemand): number {
  return Math.min(demand.count, demand.options.length);
}

/** Ein Klick wählt eine Option oder hebt die Wahl auf; über die erlaubte Zahl hinaus geht nichts. */
export function toggledPick(demand: ChoiceDemand, option: ChoicePick): FeatureSelection {
  const chosen = demand.picks.some((pick) => pick.id === option.id);
  const picks = chosen
    ? demand.picks.filter((pick) => pick.id !== option.id)
    : demand.picks.length < demand.count
      ? [...demand.picks, option]
      : demand.picks;
  return { featureId: demand.feature.id, picks };
}

/** Gibt es über „Auch andere“ mehr als die eingeschränkte Auswahl? */
export function canWiden(demand: ChoiceDemand): boolean {
  return demand.widerOptions.length > demand.options.length;
}

/** Die eingeschränkte Auswahl samt dem, was außerhalb schon gewählt ist; mit `wide` alles */
export function shownOptions(demand: ChoiceDemand, wide: boolean): readonly ChoicePick[] {
  if (wide) {
    return demand.widerOptions;
  }
  const inList = new Set(demand.options.map(({ id }) => id));
  return [...demand.options, ...demand.picks.filter((pick) => !inList.has(pick.id))];
}

/** Kompendium-Kennung `regelversion:slug` → Slug für Links und Tooltips */
export function slugOfPick(pick: ChoicePick): string {
  return pick.id.slice(pick.id.lastIndexOf(':') + 1);
}
