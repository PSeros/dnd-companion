import {
  castSpell,
  type CharacterSpell,
  CharacterSpellNotFoundError,
  type CharacterState,
  findPool,
  regainResource,
  type ResourcePool,
  type Spell,
  spendResource,
  WildShapeError,
} from '@dnd/domain';

/** Was am Tisch passiert – als Delta-Kommandos, damit gleichzeitige Änderungen nicht kollidieren */
export type StateChange =
  | { readonly kind: 'spendResource'; readonly poolId: string; readonly amount: number }
  | { readonly kind: 'regainResource'; readonly poolId: string; readonly amount: number }
  /** `poolId` null: Zaubertrick oder Ritual */
  | { readonly kind: 'castSpell'; readonly spellId: string; readonly poolId: string | null }
  | { readonly kind: 'endConcentration' };

export interface StateChangeContext {
  /** Zauberplätze, Paktplätze und Merkmal-Ressourcen des berechneten Bogens */
  readonly pools: readonly ResourcePool[];
  readonly spells: readonly CharacterSpell[];
  readonly spellById: (id: string) => Spell | null;
  /** In Tiergestalt wird nicht gezaubert (bis „In Tiergestalt zaubern“). */
  readonly castingBlocked: boolean;
}

export function applyStateChange(
  state: CharacterState,
  change: StateChange,
  context: StateChangeContext,
): CharacterState {
  switch (change.kind) {
    case 'spendResource':
      return {
        ...state,
        resourcesUsed: spendResource(findPool(context.pools, change.poolId), state.resourcesUsed, change.amount),
      };
    case 'regainResource':
      return {
        ...state,
        resourcesUsed: regainResource(findPool(context.pools, change.poolId), state.resourcesUsed, change.amount),
      };
    case 'castSpell':
      if (context.castingBlocked) {
        throw new WildShapeError('noSpellcasting');
      }
      return castSpell(state, {
        spell: castableSpell(change.spellId, context),
        slot: change.poolId === null ? null : findPool(context.pools, change.poolId),
      });
    case 'endConcentration':
      return { ...state, concentratingOn: null };
  }
}

/** Nur Zauber des Charakters; fehlt der Eintrag im Kompendium, gilt der gespeicherte Grad. */
function castableSpell(spellId: string, context: StateChangeContext) {
  const entry = context.spells.find((candidate) => candidate.spell.id === spellId);
  if (entry === undefined) {
    throw new CharacterSpellNotFoundError(spellId);
  }
  return (
    context.spellById(spellId) ?? {
      name: entry.spell.name,
      level: entry.spell.level,
      concentration: false,
      ritual: false,
    }
  );
}
