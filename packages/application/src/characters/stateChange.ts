import {
  addEffect,
  adjustDeathSaves,
  castSpell,
  type CharacterSpell,
  CharacterSpellNotFoundError,
  type CharacterState,
  damageCharacter,
  type DeathSaveMark,
  endEffect,
  findPool,
  finishLongRest,
  finishShortRest,
  grantCharacterTemporaryHitPoints,
  healCharacter,
  healWildShapeWithSlot,
  type HitDie,
  type Monster,
  type NewEffect,
  InvalidHitPointChangeError,
  regainResource,
  type ResourcePool,
  type RestContext,
  rollDeathSaveFor,
  type SlotHealing,
  type Spell,
  spendResource,
  spendRolledHitDie,
  WildShapeError,
} from '@dnd/domain';
import type { IdGenerator } from '../ports/idGenerator';

/** Was am Tisch passiert – als Delta-Kommandos, damit gleichzeitige Änderungen nicht kollidieren */
export type StateChange =
  | { readonly kind: 'spendResource'; readonly poolId: string; readonly amount: number }
  | { readonly kind: 'regainResource'; readonly poolId: string; readonly amount: number }
  /** `poolId` null: Zaubertrick oder Ritual */
  | {
      readonly kind: 'castSpell';
      readonly spellId: string;
      readonly poolId: string | null;
      /** Wen die Wirkung des Zaubers erreicht; ohne Ziele nur Platz und Konzentration */
      readonly targetIds?: readonly string[];
      /** Eingetippte Heilung je Ziel */
      readonly healing?: number;
      readonly summon?: CastSummon;
    }
  | { readonly kind: 'endConcentration' }
  /** Setzt nur der Server aus der Mechanik eines Eintrags, der Client darf keine Wirkungen frei erfinden. */
  | { readonly kind: 'applyEffect'; readonly effect: NewEffect }
  | { readonly kind: 'endEffect'; readonly effectId: string }
  | { readonly kind: 'damage'; readonly amount: number }
  | { readonly kind: 'heal'; readonly amount: number }
  | { readonly kind: 'temporaryHitPoints'; readonly amount: number }
  /** Das natürliche W20-Ergebnis, am Tisch oder in der App gewürfelt */
  | { readonly kind: 'deathSave'; readonly natural: number }
  | { readonly kind: 'adjustDeathSaves'; readonly mark: DeathSaveMark; readonly delta: 1 | -1 }
  /** Die ausgegebenen Trefferwürfel mit ihren Würfen */
  | { readonly kind: 'shortRest'; readonly hitDice: readonly RolledHitDie[] }
  | { readonly kind: 'longRest' }
  /** Kampf-Tiergestalt: die Summe der gewürfelten W8 für einen Platz */
  | { readonly kind: 'slotHealing'; readonly poolId: string; readonly rolled: number };

export interface CastSummon {
  readonly creatureId: string;
  readonly count: number;
}

export interface RolledHitDie {
  readonly die: HitDie;
  readonly rolled: number;
}

export interface StateChangeContext {
  /** Zauberplätze, Paktplätze und Merkmal-Ressourcen des berechneten Bogens */
  readonly pools: readonly ResourcePool[];
  readonly spells: readonly CharacterSpell[];
  readonly spellById: (id: string) => Spell | null;
  /** In Tiergestalt wird nicht gezaubert (bis „In Tiergestalt zaubern“). */
  readonly castingBlocked: boolean;
  /** null, solange der Bogen nicht berechnet werden kann (keine Klasse) */
  readonly rest: RestContext | null;
  readonly constitutionModifier: number;
  /** Aus Merkmalen wie Kampf-Tiergestalt; null ohne */
  readonly slotHealing: SlotHealing | null;
  readonly ids: IdGenerator;
  /** Nur geladen, wenn der Zauber etwas beschwört */
  readonly monsters: readonly Monster[];
}

export function applyStateChange(
  state: CharacterState,
  change: StateChange,
  context: StateChangeContext,
): CharacterState {
  switch (change.kind) {
    case 'spendResource':
    case 'regainResource':
      return applyResourceChange(state, change, context);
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
    case 'applyEffect':
      return addEffect(state, { ...change.effect, id: context.ids.next() });
    case 'endEffect':
      return endEffect(state, change.effectId);
    default:
      return applyHitPointChange(state, change, context);
  }
}

const RESOURCE_CHANGES = { spendResource, regainResource };

function applyResourceChange(
  state: CharacterState,
  change: { readonly kind: keyof typeof RESOURCE_CHANGES; readonly poolId: string; readonly amount: number },
  context: StateChangeContext,
): CharacterState {
  const pool = findPool(context.pools, change.poolId);
  return { ...state, resourcesUsed: RESOURCE_CHANGES[change.kind](pool, state.resourcesUsed, change.amount) };
}

type HitPointChange = Exclude<
  StateChange,
  {
    readonly kind: 'spendResource' | 'regainResource' | 'castSpell' | 'endConcentration' | 'applyEffect' | 'endEffect';
  }
>;

function applyHitPointChange(state: CharacterState, change: HitPointChange, context: StateChangeContext) {
  const rest = restContextOf(context);
  switch (change.kind) {
    case 'damage':
      return damageCharacter(state, change.amount, rest).state;
    case 'heal':
      return healCharacter(state, change.amount, rest.hitPointMaximum);
    case 'temporaryHitPoints':
      return grantCharacterTemporaryHitPoints(state, change.amount);
    case 'deathSave':
      return rollDeathSaveFor(state, change.natural);
    case 'adjustDeathSaves':
      return adjustDeathSaves(state, change);
    case 'shortRest':
      return finishShortRest(spendHitDice(state, change.hitDice, context), rest).state;
    case 'longRest':
      return finishLongRest(state, rest).state;
    case 'slotHealing':
      return healWithSlot(state, change, context);
  }
}

function healWithSlot(
  state: CharacterState,
  change: { readonly poolId: string; readonly rolled: number },
  context: StateChangeContext,
): CharacterState {
  if (context.slotHealing === null) {
    throw new WildShapeError('unavailable');
  }
  return healWildShapeWithSlot(state, {
    healing: context.slotHealing,
    slot: findPool(context.pools, change.poolId),
    rolled: change.rolled,
    hitPointMaximum: restContextOf(context).hitPointMaximum,
  });
}

/** Erst die Trefferwürfel, dann lädt die Rast auf */
function spendHitDice(state: CharacterState, hitDice: readonly RolledHitDie[], context: StateChangeContext) {
  const rest = restContextOf(context);
  return hitDice.reduce(
    (current, { die, rolled }) =>
      spendRolledHitDie(current, { die, constitutionModifier: context.constitutionModifier, context: rest }, rolled)
        .state,
    state,
  );
}

function restContextOf(context: StateChangeContext): RestContext {
  if (context.rest === null) {
    throw new InvalidHitPointChangeError('Ohne Klasse gibt es kein Trefferpunktemaximum.');
  }
  return context.rest;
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
