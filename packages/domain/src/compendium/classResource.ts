import type { Ability } from '../abilities/abilityScore';
import type { Recharge } from '../rest/resourcePool';

/** Wie viele Anwendungen ein Klassenmerkmal auf einer Stufe hat */
export type ResourceUses =
  /** Wert aus einer Spalte der Klassentabelle („Kampfrausch-Anzahl“, „Ki-Punkte“) */
  | { readonly kind: 'column'; readonly column: string }
  /** Feste Anzahl ab bestimmten Stufen, aufsteigend: [ab Stufe, Anzahl] */
  | { readonly kind: 'steps'; readonly steps: readonly (readonly [number, number])[] }
  /** Attributsmodifikator plus Bonus, mindestens `minimum` (Bardische Inspiration, Göttliches Gespür) */
  | { readonly kind: 'abilityModifier'; readonly ability: Ability; readonly bonus: number; readonly minimum: number }
  /** Vielfaches der Klassenstufe (Handauflegen: 5 × Stufe) */
  | { readonly kind: 'perLevel'; readonly factor: number };

/** Ein Klassenmerkmal mit begrenzten Anwendungen: Kampfrausch, Ki-Punkte, Göttliche Macht fokussieren … */
export interface ClassResource {
  /** Kennung des Pools; bleibt über alle Stufen gleich, damit verbrauchte Anwendungen erhalten bleiben. */
  readonly id: string;
  readonly name: string;
  /** Klassenstufen, auf denen das Merkmal so gilt (Bardische Inspiration lädt ab Stufe 5 schon nach kurzer Rast) */
  readonly levels: { readonly from: number; readonly to: number };
  readonly uses: ResourceUses;
  readonly recharges: readonly Recharge[];
}
