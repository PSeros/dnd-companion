import {
  ABILITIES,
  type Ability,
  type AbilityScoreMethod,
  type AbilityScores,
  BASE_ABILITY_SCORES,
  type BuildBackground,
  type BuildChoice,
  type BuildClass,
  type BuildProblem,
  type BuildSpecies,
  type BuildStep,
  type CharacterBuild,
  EMPTY_BUILD,
  type FeatureSelection,
  type Edition,
  problemsOfStep,
  type ResolvedBuild,
  type Skill,
  withoutLastLevel,
  withSelection,
} from '@dnd/domain';
import type { StepStatus } from '../components/StepList';

/** Die Schritte des Wizards in ihrer Reihenfolge; Regeln, Zauber und Abschluss haben keine eigenen Regelprobleme. */
export const WIZARD_STEPS = [
  'edition',
  'species',
  'class',
  'background',
  'abilities',
  'skills',
  'spells',
  'review',
] as const;
export type WizardStep = (typeof WIZARD_STEPS)[number];

/**
 * Beim Bearbeiten steht die Regelversion fest – Inventar und Zauber hängen an ihr. Zauber ändert danach der
 * Zauber-Reiter bzw. der Stufenaufstieg.
 */
export const EDIT_STEPS: readonly WizardStep[] = WIZARD_STEPS.filter((step) => step !== 'edition' && step !== 'spells');

/** Den Schritt „Zauber“ gibt es nur, wenn die Klasse auf Stufe 1 etwas zu wählen hat. */
export function creationSteps(withSpells: boolean): readonly WizardStep[] {
  return WIZARD_STEPS.filter((step) => step !== 'spells' || withSpells);
}

export interface WizardDraft {
  readonly edition: Edition;
  readonly name: string;
  readonly build: CharacterBuild;
}

export const NEW_DRAFT: WizardDraft = { edition: '2014', name: '', build: EMPTY_BUILD };

/** Eine andere Regelversion hat andere Einträge: Die Wahl beginnt neu, nur die Attributswerte bleiben. */
export function withEdition(draft: WizardDraft, edition: Edition): WizardDraft {
  if (edition === draft.edition) {
    return draft;
  }
  const { abilityScoreMethod, baseAbilityScores } = draft.build;
  return { ...draft, edition, build: { ...EMPTY_BUILD, abilityScoreMethod, baseAbilityScores } };
}

export function withSpecies(draft: WizardDraft, species: BuildChoice<BuildSpecies>): WizardDraft {
  return change(draft, { species, subspecies: null, speciesIncreases: [], reassignedSpeciesIncreases: null });
}

export function withSubspecies(draft: WizardDraft, subspecies: CharacterBuild['subspecies']): WizardDraft {
  return change(draft, { subspecies, speciesIncreases: [], reassignedSpeciesIncreases: null });
}

/**
 * Optionale Regel „Herkunft anpassen“ ein- oder ausschalten bzw. neu verteilen. Frei gewählte Attribute, die jetzt
 * eine feste Erhöhung tragen, fallen aus der Wahl („zwei andere“).
 */
export function withReassignedSpeciesIncreases(
  draft: WizardDraft,
  reassigned: CharacterBuild['reassignedSpeciesIncreases'],
): WizardDraft {
  const occupied = (ability: Ability) => (reassigned?.[ability] ?? 0) > 0;
  return change(draft, {
    reassignedSpeciesIncreases: reassigned,
    speciesIncreases: draft.build.speciesIncreases.filter((ability) => !occupied(ability)),
  });
}

/** Eine Erhöhung wandert auf ein anderes Attribut; trägt das schon eine, tauschen beide. */
export function moveIncrease(
  increases: Readonly<Partial<Record<Ability, number>>>,
  from: Ability,
  to: Ability,
): Partial<Record<Ability, number>> {
  if (from === to) {
    return increases;
  }
  const moved = Object.fromEntries(
    Object.entries(increases).filter(([ability]) => ability !== from && ability !== to),
  ) as Partial<Record<Ability, number>>;
  const displaced = increases[to];
  return { ...moved, [to]: increases[from] ?? 0, ...(displaced === undefined ? {} : { [from]: displaced }) };
}

export function withClass(draft: WizardDraft, characterClass: BuildChoice<BuildClass>): WizardDraft {
  return change(draft, { classes: [{ characterClass, level: 1, subclass: null, levelUps: [] }], classSkills: [] });
}

/** Freier Modus: Änderungen an der eigenen Klasse behalten ihre Stufen und die übrigen Entscheidungen. */
export function withCustomClass(draft: WizardDraft, entry: BuildClass): WizardDraft {
  const [first, ...others] = draft.build.classes;
  if (first === undefined) {
    return withClass(draft, { source: 'custom', entry });
  }
  return change(draft, { classes: [{ ...first, characterClass: { source: 'custom', entry } }, ...others] });
}

export function withSubclass(
  draft: WizardDraft,
  choice: { readonly index: number; readonly subclass: string | null },
): WizardDraft {
  return change(draft, {
    classes: draft.build.classes.map((levels, index) =>
      index === choice.index ? { ...levels, subclass: choice.subclass } : levels,
    ),
  });
}

/** Kampfstil, Anrufungen, Expertise …: die Wahl zu einem Merkmal ersetzen */
export function withFeatureSelection(draft: WizardDraft, selection: FeatureSelection): WizardDraft {
  return { ...draft, build: withSelection(draft.build, selection) };
}

/** Beim Bearbeiten: die höchste Stufe einer Klasse samt ihren Entscheidungen zurücknehmen */
export function withLevelTakenBack(draft: WizardDraft, resolved: ResolvedBuild, index: number): WizardDraft {
  return { ...draft, build: withoutLastLevel(resolved, index) };
}

/** Fertigkeiten, die der neue Hintergrund schon gibt, fallen aus der Wahl der Klasse heraus. */
export function withBackground(
  draft: WizardDraft,
  background: BuildChoice<BuildBackground>,
  grantedSkills: readonly Skill[],
): WizardDraft {
  return change(draft, {
    background,
    backgroundIncreases: {},
    classSkills: draft.build.classSkills.filter((skill) => !grantedSkills.includes(skill)),
  });
}

/** Ein Methodenwechsel beginnt bei den Ausgangswerten; die Standardreihe startet absteigend verteilt. */
export function withAbilityScoreMethod(draft: WizardDraft, method: AbilityScoreMethod): WizardDraft {
  if (method === draft.build.abilityScoreMethod) {
    return draft;
  }
  return change(draft, { abilityScoreMethod: method, baseAbilityScores: startingScores(method) });
}

export function withAbilityScores(draft: WizardDraft, scores: AbilityScores): WizardDraft {
  return change(draft, { baseAbilityScores: scores });
}

/** Verteilen einer festen Wertereihe: Hat ein anderes Attribut den Wert schon, bekommt es den bisherigen. */
export function swapScore(scores: AbilityScores, ability: Ability, value: number): AbilityScores {
  const holder = ABILITIES.find((other) => other !== ability && scores[other] === value);
  return { ...scores, [ability]: value, ...(holder === undefined ? {} : { [holder]: scores[ability] }) };
}

/** Freier Modus: Änderungen am eigenen Hintergrund behalten die übrigen Entscheidungen. */
export function withCustomBackground(draft: WizardDraft, entry: BuildBackground): WizardDraft {
  return change(draft, { background: { source: 'custom', entry } });
}

export function withSpeciesIncreases(draft: WizardDraft, speciesIncreases: readonly Ability[]): WizardDraft {
  return change(draft, { speciesIncreases });
}

export function withBackgroundIncreases(
  draft: WizardDraft,
  backgroundIncreases: CharacterBuild['backgroundIncreases'],
): WizardDraft {
  return change(draft, { backgroundIncreases });
}

export function withClassSkills(draft: WizardDraft, classSkills: readonly Skill[]): WizardDraft {
  return change(draft, { classSkills });
}

export function withExtraSkills(draft: WizardDraft, extraSkills: readonly Skill[]): WizardDraft {
  return change(draft, { extraSkills });
}

function change(draft: WizardDraft, changes: Partial<CharacterBuild>): WizardDraft {
  return { ...draft, build: { ...draft.build, ...changes } };
}

const STANDARD_ORDER: AbilityScores = {
  strength: 15,
  dexterity: 14,
  constitution: 13,
  intelligence: 12,
  wisdom: 10,
  charisma: 8,
};

const MANUAL_START: AbilityScores = {
  strength: 10,
  dexterity: 10,
  constitution: 10,
  intelligence: 10,
  wisdom: 10,
  charisma: 10,
};

function startingScores(method: AbilityScoreMethod): AbilityScores {
  switch (method) {
    case 'standardArray':
      return STANDARD_ORDER;
    case 'manual':
    case 'rolled':
      return MANUAL_START;
    case 'pointBuy':
      return BASE_ABILITY_SCORES;
  }
}

export type { StepStatus };

/** Erledigt ist ein Schritt ohne offene Probleme, den man schon gesehen hat; Regeln sind immer erledigt. */
export function stepStatus(
  step: WizardStep,
  context: {
    readonly current: WizardStep;
    readonly visited: ReadonlySet<WizardStep>;
    readonly problems: readonly BuildProblem[];
    readonly spellsComplete: boolean;
  },
): StepStatus {
  if (step === context.current) {
    return 'current';
  }
  if (step === 'edition' || step === 'review') {
    return context.visited.has(step) ? 'done' : 'open';
  }
  if (step === 'spells') {
    return context.spellsComplete && context.visited.has(step) ? 'done' : 'open';
  }
  const clean = problemsOfStep(context.problems, step satisfies BuildStep).length === 0;
  return clean && context.visited.has(step) ? 'done' : 'open';
}
