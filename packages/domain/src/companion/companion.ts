import type { Monster } from '../compendium/monster';
import { InvalidHitPointChangeError } from '../combat/characterHitPoints';
import { grantTemporaryHitPoints, heal, type HitPoints, takeDamage } from '../combat/hitPoints';
import type { Effect } from '../effects/effect';

/** Ein gerufenes Wesen mit eigener Kopie des Wertekastens, damit ein entferntes Paket ihm nichts tut */
export interface Companion {
  readonly id: string;
  readonly name: string;
  readonly creature: Monster;
  readonly hitPoints: HitPoints;
  readonly effects: readonly Effect[];
  /** Von einem Konzentrationszauber gerufen: Endet sie, verschwindet das Wesen. */
  readonly concentrationOf?: string;
  /** Kennung des Eintrags, der das Wesen gerufen hat; von Hand Gerufene haben keine */
  readonly summonedBy?: string;
}

export type CompanionStatus = 'active' | 'fallen';

/** Mehr kommt auch mit Tiere beschwören oder Tote beleben kaum zusammen. */
export const MAX_COMPANIONS = 40;
export const MAX_CALLED_AT_ONCE = 20;
export const MAX_FAVORITE_CREATURES = 40;

export type CompanionRefusal = 'unknown' | 'tooMany' | 'tooManyFavorites' | 'noneCalled' | 'noBond';

export class CompanionError extends Error {
  constructor(readonly reason: CompanionRefusal) {
    super(`Gefährte: ${reason}`);
    this.name = 'CompanionError';
  }
}

/** Je eine Kennung pro Wesen; mehrere derselben Kreatur bekommen laufende Nummern. */
export function newCompanions(creature: Monster, ids: readonly string[]): readonly Companion[] {
  if (ids.length === 0) {
    throw new CompanionError('noneCalled');
  }
  const numbered = ids.length > 1;
  return ids.map((id, index) => ({
    id,
    name: numbered ? `${creature.name} ${index + 1}` : creature.name,
    creature,
    hitPoints: { current: creature.hitPoints, maximum: creature.hitPoints, temporary: 0 },
    effects: [],
  }));
}

export function withAddedCompanions(
  companions: readonly Companion[],
  added: readonly Companion[],
): readonly Companion[] {
  if (companions.length + added.length > MAX_COMPANIONS) {
    throw new CompanionError('tooMany');
  }
  return [...companions, ...added];
}

/** Ändert genau einen Gefährten; eine unbekannte Kennung ist ein Fehler, kein stilles Nichtstun. */
export function updateCompanion(
  companions: readonly Companion[],
  change: { readonly id: string; readonly update: (companion: Companion) => Companion },
): readonly Companion[] {
  if (!companions.some((companion) => companion.id === change.id)) {
    throw new CompanionError('unknown');
  }
  return companions.map((companion) => (companion.id === change.id ? change.update(companion) : companion));
}

/** Wegschicken gilt für alle gerufenen Wesen einer Kreatur. */
export function withoutCreature(companions: readonly Companion[], creatureId: string): readonly Companion[] {
  return companions.filter((companion) => companion.creature.id !== creatureId);
}

export function damageCompanion(companion: Companion, amount: number): Companion {
  assertAmount(amount);
  return { ...companion, hitPoints: takeDamage(companion.hitPoints, amount).hitPoints };
}

export function healCompanion(companion: Companion, amount: number): Companion {
  assertAmount(amount);
  return { ...companion, hitPoints: heal(companion.hitPoints, amount) };
}

export function grantCompanionTemporaryHitPoints(companion: Companion, amount: number): Companion {
  assertAmount(amount);
  return { ...companion, hitPoints: grantTemporaryHitPoints(companion.hitPoints, amount) };
}

export function companionsAfterLongRest(companions: readonly Companion[]): readonly Companion[] {
  return companions.map((companion) => ({
    ...companion,
    hitPoints: { ...companion.hitPoints, current: companion.hitPoints.maximum, temporary: 0 },
  }));
}

export function withFavoriteCreature(favorites: readonly string[], creatureId: string): readonly string[] {
  if (favorites.includes(creatureId)) {
    return favorites;
  }
  if (favorites.length >= MAX_FAVORITE_CREATURES) {
    throw new CompanionError('tooManyFavorites');
  }
  return [...favorites, creatureId];
}

export function withoutFavoriteCreature(favorites: readonly string[], creatureId: string): readonly string[] {
  return favorites.filter((id) => id !== creatureId);
}

export function companionStatusOf(companion: Companion): CompanionStatus {
  return companion.hitPoints.current === 0 ? 'fallen' : 'active';
}

function assertAmount(amount: number): void {
  if (!Number.isInteger(amount) || amount < 1) {
    throw new InvalidHitPointChangeError(`Kein gültiger Betrag: ${amount}`);
  }
}
