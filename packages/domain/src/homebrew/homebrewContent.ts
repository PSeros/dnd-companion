import type { Feature } from '../compendium/feature';
import type { Spell } from '../compendium/spell';
import type { CustomItem } from '../inventory/inventory';

/** Inhalt eines Zaubers ohne Kennung, Quelle und Regelversion – die ergeben sich aus dem Homebrew-Eintrag. */
export type SpellData = Omit<Spell, 'id' | 'slug' | 'source' | 'edition' | 'mechanics'>;
/** Das Volk ergibt sich bei Homebrew aus der Herkunft – Unterarten gibt es dort nicht. */
/** Homebrew-Fähigkeiten sind (noch) reiner Text: ohne Wahl, Wirkung und Anwendungen. */
export type FeatureData = Omit<
  Feature,
  'id' | 'slug' | 'source' | 'edition' | 'species' | 'choice' | 'effects' | 'uses' | 'mechanics'
>;

export const HOMEBREW_KINDS = ['spell', 'feature', 'item'] as const;
export type HomebrewKind = (typeof HOMEBREW_KINDS)[number];

export type HomebrewContent =
  | { readonly kind: 'spell'; readonly spell: SpellData }
  | { readonly kind: 'feature'; readonly feature: FeatureData }
  | { readonly kind: 'item'; readonly item: CustomItem };
