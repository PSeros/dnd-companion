import { BODY_GROUP, type Tile, type TileGroup } from './inventoryPresenter';

export interface TileMove {
  readonly entryId: string;
  /** null = am Körper */
  readonly containerId: string | null;
}

/** Zeigt eine gezogene Kachel sofort am Ziel, bis der Server das neue Inventar schickt. */
export function withMovedTile(groups: readonly TileGroup[], move: TileMove): TileGroup[] {
  const tiles = groups.flatMap((group) => group.tiles);
  const moved = tiles.find((tile) => tile.entryId === move.entryId);
  if (moved === undefined) {
    return [...groups];
  }
  const targetId = move.containerId ?? BODY_GROUP;
  const placed: Tile = move.containerId === null ? moved : { ...moved, equipped: null };
  const withTarget = groups.some((group) => group.id === targetId)
    ? groups
    : [
        ...groups,
        { id: targetId, name: tiles.find((tile) => tile.entryId === targetId)?.name ?? '', meta: '', tiles: [] },
      ];
  return withTarget
    .map((group) => {
      const rest = group.tiles.filter((tile) => tile !== moved);
      return { ...group, tiles: group.id === targetId ? [...rest, placed] : rest };
    })
    .filter((group) => group.id === BODY_GROUP || group.tiles.length > 0);
}
