import { type Character, type Edition, resolveBuild, type Spell, type UserId } from '@dnd/domain';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import { buildCatalogFor } from './buildOptions';

export interface SpellcastingContext {
  /** Zauber einer Regelversion nach Kennung, wie sie der Besitzer sieht (SRD, Pakete, eigenes und geteiltes Homebrew) */
  readonly spellOf: (edition: Edition) => (id: string) => Spell | null;
  readonly spellcastingClassNames: (character: Character) => Promise<readonly string[]>;
}

/** Was Zauber-Änderungen brauchen; wird vor der Transaktion des Charakters geladen. */
export async function spellcastingContext(deps: CompendiumDeps, ownerId: UserId): Promise<SpellcastingContext> {
  const { spells } = await visibleCompendium(deps, { viewerId: ownerId });
  const byId = new Map(spells.map((spell) => [spell.id, spell]));
  return {
    spellOf: (edition) => (id) => {
      const spell = byId.get(id);
      return spell === undefined || spell.edition !== edition ? null : spell;
    },
    spellcastingClassNames: async (character) => {
      const resolved = resolveBuild(character.build, await buildCatalogFor(deps.catalog, character.edition));
      return resolved.classes.flatMap(({ characterClass }) =>
        characterClass === null || characterClass.spellcasting === null ? [] : [characterClass.name],
      );
    },
  };
}
