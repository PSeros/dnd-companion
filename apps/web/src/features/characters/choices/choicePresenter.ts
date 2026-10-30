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

/** Kompendium-Kennung `quelle:slug` (Pakete: `pack:name:slug`) → Slug für Links und Tooltips */
export function slugOfPick(pick: ChoicePick): string {
  return pick.id.slice(pick.id.lastIndexOf(':') + 1);
}
