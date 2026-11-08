/** Eine Zeile im Verlauf der Spielleitung; die Oberfläche übersetzt `kind`. */
export type EncounterLogEntry =
  | {
      readonly kind: 'damage' | 'heal' | 'temporaryHitPoints';
      readonly round: number;
      readonly name: string;
      readonly amount: number;
    }
  | {
      readonly kind: 'condition' | 'conditionEnded';
      readonly round: number;
      readonly name: string;
      readonly condition: string;
    }
  | {
      readonly kind: 'defeated' | 'dropped' | 'joined' | 'left' | 'revealed';
      readonly round: number;
      readonly name: string;
    }
  | { readonly kind: 'effectCast'; readonly round: number; readonly name: string; readonly spell: string }
  | { readonly kind: 'started' | 'round'; readonly round: number };
