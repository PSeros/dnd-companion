import type { StateChange } from '@dnd/application';
import type { CastLevel, InventoryEntryId } from '@dnd/domain';

/** Ein Platz, mit dem sich ein Zauber wirken lässt; `poolId` null = als Ritual ohne Platz */
export interface CastOption {
  readonly poolId: string | null;
  readonly label: string;
  readonly remaining: number | null;
  /** Bestimmt, wie viele Ziele möglich sind; null ohne Platz */
  readonly slotLevel: number | null;
  /** Gegenstände: was diese Wahl an Ladungen kostet und ob noch so viele da sind */
  readonly charges?: { readonly cost: number; readonly enough: boolean };
}

/** `chooseCharges`: Die Wahl im Dialog ist die Ladungszahl (Ring des Widders), sonst der Grad. */
export interface ItemCastTarget {
  readonly kind: 'item';
  readonly entryId: string;
  readonly power: string;
  readonly chooseCharges: boolean;
}

/** Benutzen ohne Dialog oder als Kern des Dialogs: Grad bzw. Ladungszahl aus der gewählten Option */
export function itemUseOf(target: ItemCastTarget, option: CastOption | undefined): StateChange {
  const base = { kind: 'useItem', entryId: target.entryId as InventoryEntryId, power: target.power } as const;
  if (option === undefined) {
    return base;
  }
  return target.chooseCharges
    ? { ...base, charges: option.charges?.cost ?? 0 }
    : { ...base, ...(option.slotLevel === null ? {} : { level: option.slotLevel }) };
}

/** Platz, Grad und Ladungen zusammen: Gegenstände haben keine Plätze, aber mehrere Grade. */
export function optionKey(option: CastOption): string {
  return [option.poolId ?? 'none', option.slotLevel ?? '', option.charges?.cost ?? ''].join(':');
}

/** Ohne freien Platz bzw. ohne genug Ladungen lässt sich eine Option nicht wählen. */
export function isOptionAvailable(option: CastOption): boolean {
  return option.remaining !== 0 && option.charges?.enough !== false;
}

/** Zaubergrad und gewählter Platz; ohne Platz bleibt es beim eigenen Grad. */
export function castLevelOf(level: number, option: CastOption | undefined): CastLevel {
  return { spellLevel: level, slotLevel: option?.slotLevel ?? null };
}
