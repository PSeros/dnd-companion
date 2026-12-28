import type { EntryMechanics } from '../compendium/entryMechanics';
import type { Feature } from '../compendium/feature';
import type { Spell } from '../compendium/spell';
import type { CustomItem } from '../inventory/inventory';
import type { HomebrewCreature } from './homebrewCreature';

/**
 * Inhalt eines Zaubers ohne Kennung, Quelle und Regelversion – die ergeben sich aus dem Homebrew-Eintrag. Einträge von
 * vor dem Baukasten haben keine `mechanics` und wirken nur als Text.
 */
export type SpellData = Omit<Spell, 'id' | 'slug' | 'source' | 'edition' | 'mechanics'> & {
  readonly mechanics?: EntryMechanics;
};
/**
 * Das Volk ergibt sich bei Homebrew aus der Herkunft – Unterarten gibt es dort nicht. Eine Wahl kennt Homebrew nicht;
 * Wirkung, Anwendungen, Mechanik und Attributswerterhöhung fehlen bei Einträgen von vor dem Baukasten.
 */
export type FeatureData = Omit<
  Feature,
  'id' | 'slug' | 'source' | 'edition' | 'species' | 'choice' | 'effects' | 'uses' | 'mechanics' | 'abilityIncrease'
> &
  Partial<Pick<Feature, 'effects' | 'uses' | 'mechanics' | 'abilityIncrease'>>;

export const HOMEBREW_KINDS = ['spell', 'feature', 'item', 'creature'] as const;
export type HomebrewKind = (typeof HOMEBREW_KINDS)[number];

export type HomebrewContent =
  | { readonly kind: 'spell'; readonly spell: SpellData }
  | { readonly kind: 'feature'; readonly feature: FeatureData }
  | { readonly kind: 'item'; readonly item: CustomItem }
  | { readonly kind: 'creature'; readonly creature: HomebrewCreature };
