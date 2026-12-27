import type { ActiveWildShape, CharacterState } from '../character/characterState';
import type { ResolvedBuild } from '../character/resolvedBuild';
import { type ResourcePool, spendResource } from '../rest/resourcePool';
import type { Ruleset } from '../ruleset/ruleset';
import { normalizeSearchText } from '../compendium/searchText';
import type { ExtraForms } from './wildShapeBoosts';
import type { WildShapeForm, WildShapeLimits } from './wildShapeLimits';

/** Die Ressource „Tiergestalt“ der Druidenklasse */
export const WILD_SHAPE_POOL_ID = 'druid.wildShape';

/** „In Tiergestalt zaubern“ (Stufe 18) hebt das Zauberverbot auf. */
const BEAST_SPELLS_LEVEL = 18;

/** Optionale Regel des Abenteuers: Spielleitung und Gruppe können auch andere Kreaturen als Tiere erlauben. */
export const WILD_SHAPE_CREATURES = ['beasts', 'anyCreature'] as const;
export type WildShapeCreatures = (typeof WILD_SHAPE_CREATURES)[number];

export interface WildShapeRules {
  readonly limits: WildShapeLimits;
  readonly creatures: WildShapeCreatures;
  /** Gestalten, die Merkmale zusätzlich erlauben (Elementare) */
  readonly extraForms: readonly ExtraForms[];
}

export type WildShapeRefusal =
  'unavailable' | 'notAllowed' | 'unknownForm' | 'tooManyForms' | 'notTransformed' | 'noSpellcasting';

export class WildShapeError extends Error {
  constructor(readonly reason: WildShapeRefusal) {
    super(`Tiergestalt nicht möglich: ${reason}`);
    this.name = 'WildShapeError';
  }
}

/** Druidenstufe aus Klassen des Kompendiums; eigene Klassen im freien Modus zählen nicht. */
export function druidLevelOf(resolved: ResolvedBuild): number {
  return resolved.classes.filter(({ details }) => details?.key === 'druid').reduce((sum, { level }) => sum + level, 0);
}

export function isAllowedForm(form: WildShapeForm, rules: WildShapeRules): boolean {
  return withinLimits(form, rules) || extraFormsOf(form, rules) !== undefined;
}

/** Eine Anwendung je Verwandlung; Zusatzgestalten wie Elementare können mehr kosten. */
export function transformationCost(form: WildShapeForm, rules: WildShapeRules): number {
  return withinLimits(form, rules) ? 1 : (extraFormsOf(form, rules)?.cost ?? 1);
}

function extraFormsOf(form: WildShapeForm, rules: WildShapeRules): ExtraForms | undefined {
  const name = normalizeSearchText(form.name);
  return rules.extraForms.find((extra) => extra.names.some((candidate) => normalizeSearchText(candidate) === name));
}

/** Wesen, die mit einem Beschwörer wachsen, sind keine Tiere aus der Natur. */
function withinLimits(form: WildShapeForm, rules: WildShapeRules): boolean {
  const { limits } = rules;
  return (
    form.scaling === undefined &&
    (rules.creatures === 'anyCreature' || form.type === 'beast') &&
    form.challengeRating <= limits.maxChallenge &&
    (limits.flying || (form.speeds.fly ?? 0) === 0) &&
    (limits.swimming || (form.speeds.swim ?? 0) === 0)
  );
}

/** Eine bekannte Gestalt (2024) oder einen Favoriten (2014) merken; schon Gemerktes bleibt, wie es ist. */
export function withWildShapeForm(
  forms: readonly string[],
  change: { readonly form: WildShapeForm; readonly rules: WildShapeRules },
): readonly string[] {
  if (forms.includes(change.form.id)) {
    return forms;
  }
  assertAllowed(change.form, change.rules);
  const { knownForms } = change.rules.limits;
  if (knownForms !== null && forms.length >= knownForms) {
    throw new WildShapeError('tooManyForms');
  }
  return [...forms, change.form.id];
}

export function withoutWildShapeForm(forms: readonly string[], formId: string): readonly string[] {
  return forms.filter((id) => id !== formId);
}

export interface Transformation {
  readonly form: WildShapeForm;
  readonly rules: WildShapeRules;
  /** Bekannte Gestalten bzw. Favoriten */
  readonly forms: readonly string[];
  /** null, wenn die Anwendungen unbegrenzt sind (Erzdruide 2014) */
  readonly pool: ResourcePool | null;
  readonly druidLevel: number;
  /** Faktor auf die Druidenstufe für temporäre TP (2024; Zirkel des Mondes: 3) */
  readonly temporaryHitPointsPerLevel: number;
  readonly ruleset: Ruleset;
}

/** Verwandeln kostet eine Anwendung, auch aus einer Tiergestalt in die nächste. */
export function enterWildShape(state: CharacterState, transformation: Transformation): CharacterState {
  const { form, rules, pool } = transformation;
  assertAllowed(form, rules);
  const cost = transformationCost(form, rules);
  const known = cost > 1 || rules.limits.knownForms === null || transformation.forms.includes(form.id);
  if (!known) {
    throw new WildShapeError('unknownForm');
  }
  const spent = pool === null ? state : { ...state, resourcesUsed: spendResource(pool, state.resourcesUsed, cost) };
  return transformation.ruleset.wildShapeState(spent, {
    form,
    temporaryHitPoints: transformation.druidLevel * transformation.temporaryHitPointsPerLevel,
  });
}

/** Temporäre TP aus der Verwandlung bleiben, die Gestalt und ihre Trefferpunkte gehen. */
export function leaveWildShape(state: CharacterState): CharacterState {
  if (state.wildShape === null) {
    throw new WildShapeError('notTransformed');
  }
  return { ...state, wildShape: null };
}

export function activeWildShapeOf(form: WildShapeForm, hitPoints: ActiveWildShape['hitPoints']): ActiveWildShape {
  return { formId: form.id, name: form.name, hitPoints };
}

export function castingBlockedByWildShape(state: CharacterState, druidLevel: number): boolean {
  return state.wildShape !== null && druidLevel < BEAST_SPELLS_LEVEL;
}

function assertAllowed(form: WildShapeForm, rules: WildShapeRules): void {
  if (!isAllowedForm(form, rules)) {
    throw new WildShapeError('notAllowed');
  }
}
