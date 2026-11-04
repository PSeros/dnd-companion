import {
  type ActiveWildShape,
  boostedLimits,
  type BuildCatalog,
  type CampaignRules,
  castingBlockedByWildShape,
  type Character,
  DEFAULT_CAMPAIGN_RULES,
  druidLevelOf,
  filterMonsters,
  isAllowedForm,
  type Monster,
  resolveBuild,
  type SlotHealing,
  rulesetFor,
  type WildShapeBoosts,
  wildShapeBoostsOf,
  type WildShapeRules,
} from '@dnd/domain';
import { type MonsterSummary, monsterSummary } from '../compendium/searchMonsters';

export interface WildShapeFormView {
  readonly id: string;
  /** null, wenn der Wertekasten im Bestiarium fehlt (etwa ein entferntes Paket) */
  readonly monster: Monster | null;
}

export interface WildShapeView extends WildShapeRules {
  readonly druidLevel: number;
  /** 2024 die bekannten Gestalten, 2014 die Favoriten */
  readonly forms: readonly WildShapeFormView[];
  /** Alle Gestalten, die Stufe und Abenteuer erlauben – für „Gestalt hinzufügen“ */
  readonly options: readonly MonsterSummary[];
  /** null in eigener Gestalt */
  readonly active: { readonly shape: ActiveWildShape; readonly monster: Monster | null } | null;
  readonly castingBlocked: boolean;
  /** Kampf-Tiergestalt: verwandelt per Zauberplatz heilen; null ohne solches Merkmal */
  readonly slotHealing: SlotHealing | null;
}

export interface WildShapeContext {
  readonly catalog: BuildCatalog;
  readonly monsters: readonly Monster[];
  /** null ohne Abenteuer: dann gelten die Standardregeln */
  readonly campaignRules: CampaignRules | null;
}

export interface AllowedWildShape {
  readonly rules: WildShapeRules;
  readonly druidLevel: number;
  /** Was Merkmale wie Zirkelgestalten an der Tiergestalt ändern */
  readonly boosts: WildShapeBoosts;
}

/** Was Stufe, Merkmale und Abenteuer erlauben; null, solange der Charakter keine Tiergestalt kennt */
export function wildShapeRulesOf(
  character: Pick<Character, 'build' | 'edition'>,
  context: Pick<WildShapeContext, 'catalog' | 'campaignRules'>,
): AllowedWildShape | null {
  const resolved = resolveBuild(character.build, context.catalog);
  const druidLevel = druidLevelOf(resolved);
  const table = rulesetFor(character.edition).wildShapeLimits(druidLevel);
  if (table === null) {
    return null;
  }
  const boosts = wildShapeBoostsOf(resolved.features.map(({ feature }) => feature));
  const creatures = (context.campaignRules ?? DEFAULT_CAMPAIGN_RULES).wildShapeCreatures;
  const limits = boostedLimits(table, { boosts, druidLevel });
  return { rules: { limits, creatures, extraForms: boosts.extraForms }, druidLevel, boosts };
}

/** Die angenommene Gestalt aus dem Bestiarium; null in eigener Gestalt oder wenn sie fehlt */
export function activeFormOf(character: Pick<Character, 'state'>, monsters: readonly Monster[]): Monster | null {
  const shape = character.state.wildShape;
  return shape === null ? null : (monsters.find((monster) => monster.id === shape.formId) ?? null);
}

export function wildShapeView(character: Character, context: WildShapeContext): WildShapeView | null {
  const allowed = wildShapeRulesOf(character, context);
  if (allowed === null) {
    return null;
  }
  const { rules, druidLevel, boosts } = allowed;
  const byId = new Map(context.monsters.map((monster) => [monster.id, monster]));
  const shape = character.state.wildShape;
  return {
    ...rules,
    druidLevel,
    forms: character.wildShapeForms.map((id) => ({ id, monster: byId.get(id) ?? null })),
    options: filterMonsters(context.monsters, { edition: character.edition })
      .filter((monster) => isAllowedForm(monster, rules))
      .map(monsterSummary),
    active: shape === null ? null : { shape, monster: byId.get(shape.formId) ?? null },
    castingBlocked: castingBlockedByWildShape(character.state, druidLevel),
    slotHealing: boosts.slotHealing,
  };
}
