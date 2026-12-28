import {
  addCondition,
  addEffect,
  adjustDeathSaves,
  castSpell,
  changeExhaustion,
  type CharacterSpell,
  CharacterSpellNotFoundError,
  type CharacterState,
  damageCharacter,
  type DerivedSheet,
  type DeathSaveMark,
  type EffectCondition,
  endEffect,
  type Feature,
  type GrantedSpell,
  featurePoolId,
  findPool,
  finishLongRest,
  finishShortRest,
  grantCharacterTemporaryHitPoints,
  grantPoolId,
  healCharacter,
  healWildShapeWithSlot,
  type HealingShare,
  type HitDie,
  type Inventory,
  type Monster,
  type NewEffect,
  type PowerRequest,
  preparedSpellNames,
  InvalidHitPointChangeError,
  regainResource,
  type ResourceCost,
  type ResourcePool,
  type RestContext,
  rollDeathSaveFor,
  type SlotHealing,
  type Summoner,
  type Spell,
  spendResource,
  spendRolledHitDie,
  toggleDuration,
  toggleEffect,
  toggleEffectId,
  WildShapeError,
} from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import type { IdGenerator } from '../ports/idGenerator';
import {
  inventoryAfterItemUse,
  inventoryAfterRest,
  type ItemContext,
  type ItemRechargeRoll,
  type ItemToggleRequest,
  stateAfterItemToggle,
  stateAfterItemUse,
} from './itemUse';

/** Was am Tisch passiert – als Delta-Kommandos, damit gleichzeitige Änderungen nicht kollidieren */
export type StateChange =
  | { readonly kind: 'spendResource'; readonly poolId: string; readonly amount: number }
  | { readonly kind: 'regainResource'; readonly poolId: string; readonly amount: number }
  /** `poolId` null: Zaubertrick oder Ritual */
  | ({ readonly kind: 'castSpell'; readonly spellId: string; readonly poolId: string | null } & CastReach)
  /** Löst ein Merkmal aus: kostet seine Anwendung, wenn es welche hat */
  | ({ readonly kind: 'useFeature'; readonly featureId: string } & CastReach)
  | { readonly kind: 'toggleFeature'; readonly featureId: string; readonly toggleIndex: number }
  /** Benutzt eine Eigenschaft eines Gegenstands: Ladungen, eigener Vorrat oder ein Stück; Zauber ohne Platz */
  | ({ readonly kind: 'useItem' } & PowerRequest & CastReach)
  | ({ readonly kind: 'toggleItem' } & ItemToggleRequest)
  | { readonly kind: 'endConcentration' }
  /** Setzt nur der Server aus der Mechanik eines Eintrags, der Client darf keine Wirkungen frei erfinden. */
  | { readonly kind: 'applyEffect'; readonly effect: NewEffect }
  | { readonly kind: 'endEffect'; readonly effectId: string }
  | { readonly kind: 'addCondition'; readonly condition: EffectCondition }
  /** Stufen dazu (> 0) oder weg (< 0) */
  | { readonly kind: 'exhaustion'; readonly delta: number }
  /** (Heroische) Inspiration bekommen oder ausgeben; man hat sie oder nicht. */
  | { readonly kind: 'inspiration'; readonly active: boolean }
  | { readonly kind: 'damage'; readonly amount: number }
  | { readonly kind: 'heal'; readonly amount: number }
  | { readonly kind: 'temporaryHitPoints'; readonly amount: number }
  /** Das natürliche W20-Ergebnis, am Tisch oder in der App gewürfelt */
  | { readonly kind: 'deathSave'; readonly natural: number }
  | { readonly kind: 'adjustDeathSaves'; readonly mark: DeathSaveMark; readonly delta: 1 | -1 }
  /** Die ausgegebenen Trefferwürfel mit ihren Würfen; `recharges` für Gegenstände, die gewürfelt aufladen */
  | {
      readonly kind: 'shortRest';
      readonly hitDice: readonly RolledHitDie[];
      readonly recharges?: readonly ItemRechargeRoll[];
    }
  /** Morgengrauen läuft mit der langen Rast. */
  | { readonly kind: 'longRest'; readonly recharges?: readonly ItemRechargeRoll[] }
  /** Kampf-Tiergestalt: die Summe der gewürfelten W8 für einen Platz */
  | { readonly kind: 'slotHealing'; readonly poolId: string; readonly rolled: number };

/** Was beim Wirken oder Auslösen gewählt wurde; ohne Ziele bleibt es bei den Kosten und der Konzentration. */
export interface CastReach {
  readonly targetIds?: readonly string[];
  /** Eingetippte Heilung je Ziel */
  readonly healing?: number;
  /** Heilung aus einem Vorrat, aufgeteilt auf die Ziele (Leben erhalten) */
  readonly healingShares?: readonly HealingShare[];
  /** Eingetippte temporäre TP je Ziel (Falsches Leben) */
  readonly temporaryHitPoints?: number;
  readonly summon?: CastSummon;
  /** Die gewählte Variante einer Wirkung, etwa die Schadensart */
  readonly variant?: string;
  /** Der gewählte Zustand, der enden soll (Schwache Genesung) */
  readonly condition?: EffectCondition;
}

export interface CastSummon {
  readonly creatureId: string;
  readonly count: number;
}

export interface RolledHitDie {
  readonly die: HitDie;
  readonly rolled: number;
}

export interface StateChangeContext extends ItemContext {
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
  /** Die Merkmale des Charakters */
  readonly features: readonly Feature[];
  /** Für Wirkungen, die mit Stufe oder Attribut wachsen; null, solange der Bogen nicht berechnet werden kann */
  readonly casterSheet: Pick<DerivedSheet, 'level' | 'abilities' | 'spellHealing'> | null;
  /** Für Wesen, die mit dem Beschwörer wachsen; null, solange der Bogen nicht berechnet werden kann */
  readonly summoner: Summoner | null;
  /** An seinem Zug laufen Schalter mit Dauer herunter. */
  readonly characterId: string;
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
      return applyCast(state, change, context);
    case 'useFeature':
      return spendFeatureUse(state, change, context);
    case 'toggleFeature':
      return applyToggle(state, change, context);
    case 'useItem':
      return stateAfterItemUse(state, change, context);
    case 'toggleItem':
      return stateAfterItemToggle(state, change, context);
    default:
      return applyEffectOrHitPointChange(state, change, context);
  }
}

function applyEffectOrHitPointChange(
  state: CharacterState,
  change: EffectOrHitPointChange,
  context: StateChangeContext,
): CharacterState {
  switch (change.kind) {
    case 'endConcentration':
      return { ...state, concentratingOn: null };
    case 'applyEffect':
      return addEffect(state, { ...change.effect, id: context.ids.next() });
    case 'endEffect':
      return endEffect(state, change.effectId);
    case 'addCondition':
      return addCondition(state, change.condition, context.ids.next());
    case 'exhaustion':
      return changeExhaustion(state, change.delta);
    case 'inspiration':
      return { ...state, inspiration: change.active };
    default:
      return applyHitPointChange(state, change, context);
  }
}

/** Benutzen verbraucht, Rasten laden auf; bei allem anderen bleibt es dasselbe Inventar. */
export function inventoryAfterChange(change: StateChange, context: StateChangeContext): Inventory {
  switch (change.kind) {
    case 'useItem':
      return inventoryAfterItemUse(change, context);
    case 'shortRest':
    case 'longRest':
      return inventoryAfterRest(change, context);
    default:
      return context.inventory;
  }
}

function applyCast(
  state: CharacterState,
  change: Extract<StateChange, { readonly kind: 'castSpell' }>,
  context: StateChangeContext,
): CharacterState {
  if (context.castingBlocked) {
    throw new WildShapeError('noSpellcasting');
  }
  const spell = castableSpell(change.spellId, context);
  const slot = change.poolId === null ? null : findPool(context.pools, change.poolId);
  return castSpell(state, {
    spell,
    slot,
    granted: slot !== null && isGrantPool(spell.name, slot.id, context),
    atWill: slot === null && grantsOf(spell.name, context).some(({ uses }) => uses === 'atWill'),
  });
}

/** Der eigene Vorrat eines gewährten Zaubers oder die Klassenressource, aus der er kommt */
function isGrantPool(spellName: string, poolId: string, context: StateChangeContext): boolean {
  return context.features.some((feature) =>
    feature.mechanics.grants.spells.some(
      ({ name, uses }) =>
        name === spellName &&
        (grantPoolId(feature.id, name) === poolId || (typeof uses === 'object' && uses.resource === poolId)),
    ),
  );
}

function grantsOf(spellName: string, context: StateChangeContext): GrantedSpell[] {
  return context.features.flatMap(({ mechanics }) => mechanics.grants.spells.filter(({ name }) => name === spellName));
}

function ownedFeature(featureId: string, context: StateChangeContext): Feature {
  const feature = context.features.find(({ id }) => id === featureId);
  if (feature === undefined) {
    throw new CompendiumEntryNotFoundError('feature', featureId);
  }
  return feature;
}

/** Kosten aus einer Klassenressource gehen vor; sonst kostet es eine eigene Anwendung, wenn es welche gibt. */
function spendFeatureUse(
  state: CharacterState,
  change: Extract<StateChange, { readonly kind: 'useFeature' }>,
  context: StateChangeContext,
): CharacterState {
  const feature = ownedFeature(change.featureId, context);
  const { cost } = feature.mechanics;
  if (cost === undefined && feature.uses === null) {
    return state;
  }
  const pool = findPool(context.pools, cost?.pool ?? featurePoolId(feature.id));
  const amount = cost === undefined ? 1 : costAmount(cost, change);
  return { ...state, resourcesUsed: spendResource(pool, state.resourcesUsed, amount) };
}

/** Eingetippte Beträge gelten je Ziel; ohne Ziel kostet es nichts. */
function costAmount(cost: ResourceCost, change: CastReach): number {
  if (cost.amount !== 'entered') {
    return cost.amount;
  }
  const entered = change.healing ?? change.temporaryHitPoints ?? 0;
  return entered * (change.targetIds?.length ?? 0);
}

function applyToggle(
  state: CharacterState,
  change: { readonly featureId: string; readonly toggleIndex: number },
  context: StateChangeContext,
): CharacterState {
  const feature = ownedFeature(change.featureId, context);
  const toggle = feature.mechanics.toggles[change.toggleIndex];
  if (toggle === undefined) {
    throw new CompendiumEntryNotFoundError('feature', change.featureId);
  }
  return toggleEffect(state, {
    id: toggleEffectId(feature.id, change.toggleIndex),
    name: feature.name,
    source: 'feature',
    changes: toggle.changes,
    duration: toggleDuration(toggle, context.characterId),
  });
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

type EffectOrHitPointChange = Exclude<
  StateChange,
  {
    readonly kind:
      'spendResource' | 'regainResource' | 'castSpell' | 'useFeature' | 'toggleFeature' | 'useItem' | 'toggleItem';
  }
>;

type HitPointChange = Exclude<
  EffectOrHitPointChange,
  { readonly kind: 'endConcentration' | 'applyEffect' | 'endEffect' | 'addCondition' | 'exhaustion' | 'inspiration' }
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

/** Zauber des Charakters oder ein gewährter; fehlt der Eintrag im Kompendium, gilt der gespeicherte Grad. */
function castableSpell(spellId: string, context: StateChangeContext) {
  const entry = context.spells.find((candidate) => candidate.spell.id === spellId);
  if (entry === undefined) {
    return grantedSpell(spellId, context);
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

/** Gewährt oder immer vorbereitet durch ein Merkmal, ohne in der Zauberliste zu stehen */
function grantedSpell(spellId: string, context: StateChangeContext): Spell {
  const spell = context.spellById(spellId);
  const granted = context.features.some(
    ({ mechanics }) =>
      mechanics.grants.spells.some(({ name }) => name === spell?.name) ||
      preparedSpellNames(mechanics.grants).some((name) => name === spell?.name),
  );
  if (spell === null || !granted) {
    throw new CharacterSpellNotFoundError(spellId);
  }
  return spell;
}
