import {
  type Companion,
  type CompanionStatus,
  companionStatusOf,
  type Effect,
  type HitPoints,
  type HitPointStatus,
  hitPointStatus,
  type Monster,
} from '@dnd/domain';
import type { Route } from 'next';
import { SHEET_PARAM, SHEET_TABS } from '../sheet/sheetPresenter';

/** Welches Zeichen im Medaillon steht, wenn es kein Bild gibt */
export type CompanionIcon = 'bird' | 'paw' | 'skull' | 'sparkles' | 'flame' | 'bot';

/** Anteile des TP-Rings in Prozent: erst die TP, dann golden die temporären */
export interface HitPointRing {
  readonly current: number;
  readonly temporary: number;
  readonly status: HitPointStatus;
}

export interface CompanionMember {
  readonly id: string;
  readonly name: string;
  readonly hitPoints: HitPoints;
  readonly status: CompanionStatus;
  readonly effects: readonly Effect[];
}

/** Alle gerufenen Wesen einer Kreatur: ein Medaillon an der Charakterkarte, ein Ring in der Liste */
export interface CompanionMedallion {
  /** Kennung der Kreatur */
  readonly key: string;
  readonly name: string;
  readonly creature: Monster;
  readonly members: readonly CompanionMember[];
  readonly icon: CompanionIcon;
  readonly ring: HitPointRing;
  readonly status: CompanionStatus;
}

const PERCENT = 100;

const RING_COLORS: Readonly<Record<HitPointStatus, string>> = {
  healthy: 'var(--hp-high)',
  wounded: 'var(--hp-mid)',
  critical: 'var(--hp-low)',
  down: 'var(--border)',
};

const TYPE_ICONS: Partial<Record<Monster['type'], CompanionIcon>> = {
  undead: 'skull',
  elemental: 'flame',
  construct: 'bot',
  fey: 'sparkles',
  celestial: 'sparkles',
  fiend: 'sparkles',
};

/** Fliegende Tiere als Vogel, andere Tiere als Pfote; sonst nach Kreaturtyp */
export function companionIconOf(creature: Pick<Monster, 'type' | 'speeds'>): CompanionIcon {
  if (creature.type === 'beast') {
    return (creature.speeds.fly ?? 0) > 0 ? 'bird' : 'paw';
  }
  return TYPE_ICONS[creature.type] ?? 'paw';
}

/** Wie der TP-Balken: Temporäre TP verlängern die Gesamtlänge, damit beide Anteile zusammen 100 % nicht überschreiten. */
export function hitPointRingOf(hitPoints: HitPoints): HitPointRing {
  const total = Math.max(1, hitPoints.maximum + hitPoints.temporary);
  return {
    current: Math.round((hitPoints.current / total) * PERCENT),
    temporary: Math.round((hitPoints.temporary / total) * PERCENT),
    status: hitPointStatus(hitPoints.current, hitPoints.maximum),
  };
}

export function hitPointColor(status: HitPointStatus): string {
  return RING_COLORS[status];
}

/** Der Ring als CSS-Hintergrund: TP in der Farbe ihres Zustands, dann golden die temporären */
export function ringBackground(ring: HitPointRing): string {
  const end = ring.current + ring.temporary;
  return `conic-gradient(${RING_COLORS[ring.status]} 0 ${ring.current}%, var(--buff-foreground) ${ring.current}% ${end}%, var(--border) ${end}% 100%)`;
}

/** Ein Medaillon je Kreatur, in der Reihenfolge des Rufens */
export function companionMedallions(companions: readonly Companion[]): readonly CompanionMedallion[] {
  const groups = new Map<string, Companion[]>();
  for (const companion of companions) {
    groups.set(companion.creature.id, [...(groups.get(companion.creature.id) ?? []), companion]);
  }
  return [...groups].map(([key, group]) => medallionOf(key, group));
}

function medallionOf(key: string, companions: readonly Companion[]): CompanionMedallion {
  const [first] = companions;
  if (first === undefined) {
    throw new Error(`Leere Gruppe ${key}`);
  }
  const members = companions.map(memberOf);
  return {
    key,
    name: first.creature.name,
    creature: first.creature,
    members,
    icon: companionIconOf(first.creature),
    ring: hitPointRingOf(summedHitPoints(companions)),
    status: members.every(({ status }) => status === 'fallen') ? 'fallen' : 'active',
  };
}

function memberOf(companion: Companion): CompanionMember {
  return {
    id: companion.id,
    name: companion.name,
    hitPoints: companion.hitPoints,
    status: companionStatusOf(companion),
    effects: companion.effects,
  };
}

function summedHitPoints(companions: readonly Companion[]): HitPoints {
  return companions.reduce(
    (sum, { hitPoints }) => ({
      current: sum.current + hitPoints.current,
      maximum: sum.maximum + hitPoints.maximum,
      temporary: sum.temporary + hitPoints.temporary,
    }),
    { current: 0, maximum: 0, temporary: 0 },
  );
}

/** Der Reiter Gefährten mit dem gewählten Wesen */
export function companionHref(characterId: string, creatureId: string): Route {
  const query = new URLSearchParams({ [SHEET_PARAM.tab]: SHEET_TABS.companions, [SHEET_PARAM.companion]: creatureId });
  return `/characters/${characterId}?${query.toString()}` as Route;
}
