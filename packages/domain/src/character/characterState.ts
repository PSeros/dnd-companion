import { type DeathSaves, NO_DEATH_SAVES } from '../combat/deathSaves';
import type { Effect } from '../effects/effect';
import type { ResourceUsage } from '../rest/resourcePool';
import type { HitDiceUsage } from './hitDice';

/** Die angenommene Tiergestalt */
export interface ActiveWildShape {
  /** Kennung des Wertekastens im Bestiarium */
  readonly formId: string;
  /** Für die Anzeige, falls der Wertekasten fehlt (etwa ein entferntes Paket) */
  readonly name: string;
  /** 2014: eigene Trefferpunkte der Gestalt; 2024: null, der Charakter behält seine */
  readonly hitPoints: { readonly current: number; readonly maximum: number } | null;
}

/**
 * Der Spielstand am Tisch – getrennt vom Aufbau (`CharacterBuild`), weil ihn andere Akteure ändern
 * (Kampf statt Stufenaufstieg). Maxima stehen nicht hier, sie werden aus dem Aufbau berechnet.
 */
export interface CharacterState {
  readonly hitPoints: number;
  readonly temporaryHitPoints: number;
  readonly deathSaves: DeathSaves;
  readonly exhaustion: number;
  readonly resourcesUsed: ResourceUsage;
  readonly hitDiceSpent: HitDiceUsage;
  readonly effects: readonly Effect[];
  /** Name des Zaubers, auf den sich der Charakter konzentriert */
  readonly concentratingOn: string | null;
  readonly inspiration: boolean;
  /** null = in eigener Gestalt */
  readonly wildShape: ActiveWildShape | null;
}

export function freshCharacterState(hitPointMaximum: number): CharacterState {
  return {
    hitPoints: hitPointMaximum,
    temporaryHitPoints: 0,
    deathSaves: NO_DEATH_SAVES,
    exhaustion: 0,
    resourcesUsed: {},
    hitDiceSpent: {},
    effects: [],
    concentratingOn: null,
    inspiration: false,
    wildShape: null,
  };
}
