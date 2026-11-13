import { type Character, type Edition, resolveBuild, type Spell, type UserId } from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, visibleCompendium } from '../compendium/visibleCompendium';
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
  const { spells } = await visibleCompendium(deps, { viewerId: ownerId });
  return {
    spellOf: lookupById(spells),
    spellNamed: (edition) => (name) => spells.find((spell) => spell.name === name && spell.edition === edition) ?? null,
    spellcastingClassNames: async (character) => {
      const resolved = resolveBuild(character.build, await buildCatalogFor(deps.catalog, character.edition));
      return resolved.classes.flatMap(({ characterClass }) =>
        characterClass === null || characterClass.spellcasting === null ? [] : [characterClass.name],
      );
    },
  };
}

/** Zauber nach Kennung, wie sie der Betrachter sieht; ohne Bedarf wird nichts geladen und nichts gefunden. */
export async function spellLookupFor(
  deps: CompendiumDeps,
  scope: CompendiumScope & { readonly needed: boolean },
): Promise<(edition: Edition) => (id: string) => Spell | null> {
  if (!scope.needed) {
    return () => () => null;
  }
  return lookupById((await visibleCompendium(deps, scope)).spells);
}

function lookupById(spells: readonly Spell[]): (edition: Edition) => (id: string) => Spell | null {
  const byId = new Map(spells.map((spell) => [spell.id, spell]));
  return (edition) => (id) => {
    const spell = byId.get(id);
    return spell === undefined || spell.edition !== edition ? null : spell;
  };
}
