import type { EncounterCompanionRow, EncounterFoeRow, EncounterRow } from '@dnd/application';
import { type FoeAdjustment, hitPointStatus, type HitPointStatus, type Monster } from '@dnd/domain';

const STATUS_COLORS: Readonly<Record<HitPointStatus, string>> = {
  healthy: 'bg-hp-high',
  wounded: 'bg-hp-mid',
  critical: 'bg-hp-low',
  down: 'bg-border',
};

export interface HitPointBar {
  readonly percent: number;
  readonly color: string;
}

export function hitPointBar(current: number, maximum: number): HitPointBar {
  return {
    percent: Math.round((current / Math.max(1, maximum)) * 100),
    color: STATUS_COLORS[hitPointStatus(current, maximum)],
  };
}

/** Die gewählte Zeile, auch ein Gefährte unter seinem Helden; ohne gültige Wahl die erste */
export function shownRowOf(
  rows: readonly EncounterRow[],
  id: string | null,
): EncounterRow | EncounterCompanionRow | null {
  const companions = rows.flatMap((row) => (row.kind === 'hero' ? row.companions : []));
  return [...rows, ...companions].find((row) => row.id === id) ?? rows[0] ?? null;
}

export interface FoeGroup {
  readonly groupId: string;
  readonly foes: readonly EncounterFoeRow[];
}

/** Beim Vorbereiten zeigt jede Gegnersorte eine Zeile; die Reihenfolge ist die des ersten Auftretens. */
export function foeGroups(rows: readonly EncounterRow[]): readonly FoeGroup[] {
  const groups = new Map<string, EncounterFoeRow[]>();
  for (const row of rows) {
    if (row.kind === 'foe') {
      groups.set(row.groupId, [...(groups.get(row.groupId) ?? []), row]);
    }
  }
  return [...groups].map(([groupId, foes]) => ({ groupId, foes }));
}

export function allHaveInitiative(rows: readonly EncounterRow[]): boolean {
  return rows.length > 0 && rows.every((row) => row.initiative !== null);
}

/** Die Eingabefelder des Anpassen-Dialogs, gefüllt mit dem Wertekasten */
export function adjustmentOf(monster: Monster): FoeAdjustment {
  return {
    name: monster.name,
    armorClass: monster.armorClass,
    hitPoints: monster.hitPoints,
    initiative: monster.initiative,
    walkSpeed: monster.speeds.walk,
    abilities: monster.abilities,
    traits: monster.traits.map(({ name, description }) => ({ name, description })),
    actions: monster.actions.map(({ name, description }) => ({ name, description })),
  };
}

const INITIATIVE_PATTERN = /^-?\d{1,2}$/;

/** Eingetippte Initiative; darf durch einen schlechten Wurf auch negativ sein */
export function parseInitiative(text: string): number | null {
  const trimmed = text.trim().replace('−', '-');
  return INITIATIVE_PATTERN.test(trimmed) ? Number(trimmed) : null;
}

/** Ein Eingabefeld für ganze Zahlen: Was nicht passt, fällt auf den alten Wert zurück. */
export function parseWholeNumber(text: string, fallback: number): number {
  const value = Number(text);
  return text.trim() !== '' && Number.isInteger(value) ? value : fallback;
}
