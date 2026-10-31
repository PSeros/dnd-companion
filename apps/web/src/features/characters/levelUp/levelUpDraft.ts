import type { Ability, FeatureSelection, LevelFeat, LevelUp, LevelUpProblem, LevelUpTarget, Skill } from '@dnd/domain';
import type { SpellOption } from '../spells/PrepareSpellsDialog';
import { hasSpellChoices, type LevelUpComparison, type SpellPlan } from './levelUpComparison';

/** Fester Wert, von der App gewürfelt oder mit eigenen Würfeln am Tisch */
export const HIT_POINT_MODES = ['fixed', 'rolled', 'own'] as const;
export type HitPointMode = (typeof HIT_POINT_MODES)[number];

export interface LevelUpDraft {
  readonly levelUp: LevelUp;
  readonly hitPointMode: HitPointMode;
  /** Neue Zauber der aufsteigenden Klasse */
  readonly learn: readonly string[];
  /** Getauschter bekannter Zauber (höchstens einer) */
  readonly forget: readonly string[];
}

export const NEW_LEVEL_UP: LevelUpDraft = {
  levelUp: {
    target: { kind: 'existing', index: 0 },
    hitPointRoll: null,
    subclass: null,
    feat: null,
    skills: [],
    featureChoices: [],
  },
  hitPointMode: 'fixed',
  learn: [],
  forget: [],
};

/** Eine andere Klasse verlangt anderes: Alle Entscheidungen beginnen neu. */
export function withTarget(target: LevelUpTarget): LevelUpDraft {
  return { ...NEW_LEVEL_UP, levelUp: { ...NEW_LEVEL_UP.levelUp, target } };
}

/** Ein Moduswechsel verwirft den bisherigen Wurf. */
export function withHitPointMode(draft: LevelUpDraft, hitPointMode: HitPointMode): LevelUpDraft {
  return { ...draft, hitPointMode, levelUp: { ...draft.levelUp, hitPointRoll: null } };
}

export function withHitPointRoll(draft: LevelUpDraft, hitPointRoll: number | null): LevelUpDraft {
  return { ...draft, levelUp: { ...draft.levelUp, hitPointRoll } };
}

export function withSubclass(draft: LevelUpDraft, subclass: string | null): LevelUpDraft {
  return { ...draft, levelUp: { ...draft.levelUp, subclass } };
}

/** Ein anderes Talent beginnt die Wahl der Attribute neu. */
export function withFeat(draft: LevelUpDraft, feat: LevelFeat | null): LevelUpDraft {
  return { ...draft, levelUp: { ...draft.levelUp, feat } };
}

export function withSkills(draft: LevelUpDraft, skills: readonly Skill[]): LevelUpDraft {
  return { ...draft, levelUp: { ...draft.levelUp, skills } };
}

/** Bei der Attributswerterhöhung zwei Attribute, sonst eins: ein Klick wählt, ein zweiter hebt auf, mehr geht nicht. */
export function toggledAbility(feat: LevelFeat, ability: Ability): LevelFeat {
  if (feat.kind === 'feat') {
    return { ...feat, ability: feat.ability === ability ? null : ability };
  }
  const chosen = feat.abilities;
  if (chosen.includes(ability)) {
    return { ...feat, abilities: chosen.filter((candidate) => candidate !== ability) };
  }
  return chosen.length >= 2 ? feat : { ...feat, abilities: [...chosen, ability] };
}

/** Die Wahl zu einem Merkmal (Kampfstil, Anrufungen …) ersetzen */
export function withFeatureChoice(draft: LevelUpDraft, selection: FeatureSelection): LevelUpDraft {
  const others = draft.levelUp.featureChoices.filter(({ featureId }) => featureId !== selection.featureId);
  return { ...draft, levelUp: { ...draft.levelUp, featureChoices: [...others, selection] } };
}

/** Ein neuer Zauber kommt dazu oder fällt wieder heraus. */
export function withSpellToggled(draft: LevelUpDraft, spellId: string): LevelUpDraft {
  return { ...draft, learn: toggle(draft.learn, spellId) };
}

/** Beim Tausch fällt höchstens ein bekannter Zauber weg; ein anderer ersetzt die bisherige Wahl. */
export function withSpellSwapped(draft: LevelUpDraft, spellId: string): LevelUpDraft {
  return { ...draft, forget: draft.forget.includes(spellId) ? [] : [spellId] };
}

function toggle(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((candidate) => candidate !== id) : [...ids, id];
}

export const LEVEL_UP_STEPS = ['class', 'subclass', 'feat', 'options', 'spells'] as const;
export type LevelUpStep = (typeof LEVEL_UP_STEPS)[number];

/** Nur die Schritte, die diese Stufe verlangt; die Klasse kommt immer zuerst. */
export function levelUpSteps(comparison: LevelUpComparison | null, plan: SpellPlan | null): LevelUpStep[] {
  if (comparison === null) {
    return ['class'];
  }
  const shown: Readonly<Record<LevelUpStep, boolean>> = {
    class: true,
    subclass: comparison.demands.subclass,
    feat: comparison.demands.feat !== null,
    options: comparison.choices.length > 0,
    spells: plan !== null && hasSpellChoices(plan),
  };
  return LEVEL_UP_STEPS.filter((step) => shown[step]);
}

/** Wie viele neue Zaubertricks und Zauber gewählt sind */
export function learnedCounts(
  learn: readonly string[],
  options: readonly SpellOption[],
): { readonly cantrips: number; readonly spells: number } {
  const levels = learn.map((id) => options.find((option) => option.id === id)?.level ?? 1);
  return {
    cantrips: levels.filter((level) => level === 0).length,
    spells: levels.filter((level) => level > 0).length,
  };
}

const STEP_PROBLEMS: Readonly<Record<Exclude<LevelUpStep, 'spells'>, readonly LevelUpProblem[]>> = {
  class: ['maximumLevel', 'classUnavailable', 'multiclassRequirement', 'hitPointRollInvalid', 'skillsInvalid'],
  subclass: ['subclassMissing', 'subclassInvalid'],
  feat: ['featMissing', 'featInvalid'],
  options: ['featureChoicesOpen', 'featureChoicesInvalid'],
};

/** Erledigt ist ein Schritt ohne offene Regelprobleme; gewürfelt werden muss schon, Zauber reichen bis zur Pflicht. */
export function stepDone(
  step: LevelUpStep,
  context: {
    readonly draft: LevelUpDraft;
    readonly problems: readonly LevelUpProblem[];
    readonly plan: SpellPlan | null;
    readonly options: readonly SpellOption[];
  },
): boolean {
  const { draft, problems, plan } = context;
  if (step === 'spells') {
    return (
      plan === null || spellsComplete(plan, { learn: draft.learn, forget: draft.forget, options: context.options })
    );
  }
  const rolled = draft.hitPointMode === 'fixed' || draft.levelUp.hitPointRoll !== null;
  return (step !== 'class' || rolled) && !STEP_PROBLEMS[step].some((problem) => problems.includes(problem));
}

/** Zauber reichen, sobald die Pflicht der Stufe erfüllt ist; getauschte zählen dabei nicht mit. */
export function spellsComplete(
  plan: SpellPlan,
  choice: {
    readonly learn: readonly string[];
    readonly forget: readonly string[];
    readonly options: readonly SpellOption[];
  },
): boolean {
  const learned = learnedCounts(choice.learn, choice.options);
  return learned.cantrips >= plan.cantrips.required && learned.spells - choice.forget.length >= plan.spells.required;
}
