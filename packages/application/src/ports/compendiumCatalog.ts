import type {
  Background,
  ClassDescription,
  ConditionRule,
  ContentPack,
  Feature,
  Item,
  Species,
  Spell,
} from '@dnd/domain';

/**
 * Unveränderliche Regelinhalte für alle Benutzer: die SRDs beider Regelversionen und die Inhaltspakete der Instanz.
 * Homebrew kommt aus dem HomebrewRepository.
 */
export interface CompendiumCatalog {
  spells(): Promise<readonly Spell[]>;
  features(): Promise<readonly Feature[]>;
  conditions(): Promise<readonly ConditionRule[]>;
  classes(): Promise<readonly ClassDescription[]>;
  species(): Promise<readonly Species[]>;
  backgrounds(): Promise<readonly Background[]>;
  /** Ausrüstung und magische Gegenstände (Schatzkammer) */
  items(): Promise<readonly Item[]>;
  packs(): Promise<readonly ContentPack[]>;
}
