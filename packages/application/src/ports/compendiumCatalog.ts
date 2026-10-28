import type { ConditionRule, ContentPack, Feature, Spell } from '@dnd/domain';

/**
 * Unveränderliche Regelinhalte für alle Benutzer: die SRDs beider Regelversionen und die Inhaltspakete der Instanz.
 * Homebrew kommt aus dem HomebrewRepository.
 */
export interface CompendiumCatalog {
  spells(): Promise<readonly Spell[]>;
  features(): Promise<readonly Feature[]>;
  conditions(): Promise<readonly ConditionRule[]>;
  packs(): Promise<readonly ContentPack[]>;
}
