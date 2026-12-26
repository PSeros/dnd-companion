import { type Character, type Edition, resolveBuild, type Spell, type UserId } from '@dnd/domain';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import { buildCatalogFor } from './buildOptions';

export interface SpellcastingContext {
  /** Zauber einer Regelversion nach Kennung, wie sie der Besitzer sieht (SRD, Pakete, eigenes und geteiltes Homebrew) */
  readonly spellOf: (edition: Edition) => (id: string) => Spell | null;
  /** Dasselbe nach Namen, für Zauber aus Gegenständen; bei gleichen Namen gilt der erste */
  readonly spellNamed: (edition: Edition) => (name: string) => Spell | null;
  readonly spellcastingClassNames: (character: Character) => Promise<readonly string[]>;
}

/** Was Zauber-Änderungen brauchen; wird vor der Transaktion des Charakters geladen. */
export async function spellcastingContext(deps: CompendiumDeps, ownerId: UserId): Promise<SpellcastingContext> {
  return spellcastingContextOf(deps.catalog, (await visibleCompendium(deps, { viewerId: ownerId })).spells);
}

/** Dasselbe aus schon geladenen Zaubern */
export function spellcastingContextOf(catalog: CompendiumCatalog, spells: readonly Spell[]): SpellcastingContext {
  return {
    spellOf: spellLookupOf(spells),
    spellNamed: (edition) => (name) => spells.find((spell) => spell.name === name && spell.edition === edition) ?? null,
    spellcastingClassNames: async (character) => {
      const resolved = resolveBuild(character.build, await buildCatalogFor(catalog, character.edition));
      return resolved.classes.flatMap(({ characterClass }) =>
        characterClass === null || characterClass.spellcasting === null ? [] : [characterClass.name],
      );
    },
  };
}

/** Zauber einer Regelversion nach Kennung */
export function spellLookupOf(spells: readonly Spell[]): (edition: Edition) => (id: string) => Spell | null {
  const byId = new Map(spells.map((spell) => [spell.id, spell]));
  return (edition) => (id) => {
    const spell = byId.get(id);
    return spell === undefined || spell.edition !== edition ? null : spell;
  };
}
