export type CompanionAmountKind = 'damage' | 'heal' | 'temporaryHitPoints';

/** Die Favoriten sind die Liste; aus ihr ruft man 1 bis n Wesen und schickt sie wieder weg. */
export type CompanionChange =
  | { readonly kind: 'favorite' | 'unfavorite' | 'dismiss'; readonly creatureId: string }
  /** `bonded`: mit dem Bund eines Tiergefährten, sofern ein Merkmal ihn erlaubt */
  | { readonly kind: 'call'; readonly creatureId: string; readonly count: number; readonly bonded: boolean }
  | { readonly kind: CompanionAmountKind; readonly companionId: string; readonly amount: number }
  | { readonly kind: 'endEffect'; readonly companionId: string; readonly effectId: string };
