import { type BuildChoice, choiceName, type Edition, type ResolvedBuild } from '@dnd/domain';
import type { WizardDraft, WizardStep } from './wizardDraft';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** „+3“, „−1“ – mit echtem Minuszeichen */
export function signed(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : `+${value}`;
}

/** „Hochelf · Magier 1 · Tempeldiener“ – was bisher gewählt ist */
export function draftSummary(draft: WizardDraft): string {
  const { build } = draft;
  const species = build.subspecies?.name ?? optionalName(build.species);
  const classes = build.classes.map((levels) => `${choiceName(levels.characterClass)} ${levels.level}`);
  return [species, ...classes, optionalName(build.background)].filter((part) => part !== null).join(' · ');
}

interface SummaryContext {
  readonly draft: WizardDraft;
  readonly resolved: ResolvedBuild;
  /** Im Schritt „Zauber“ gewählte Zaubertricks und Zauber */
  readonly spellCount: number;
  readonly t: Translate;
}

const SUMMARIES: Readonly<Record<WizardStep, (context: SummaryContext) => string>> = {
  edition: ({ draft, t }) => t(`editions.${draft.edition satisfies Edition}`),
  species: ({ draft }) => draft.build.subspecies?.name ?? optionalName(draft.build.species) ?? '',
  class: ({ draft }) => draft.build.classes.map((levels) => choiceName(levels.characterClass)).join(', '),
  background: ({ draft }) => optionalName(draft.build.background) ?? '',
  abilities: ({ draft, t }) => t(`characters.methods.${draft.build.abilityScoreMethod}`),
  skills: skillCount,
  spells: ({ spellCount, t }) => (spellCount === 0 ? '' : t('characters.wizard.spellCount', { count: spellCount })),
  review: ({ draft }) => draft.name,
};

/** Was ein Schritt bisher festlegt, für die Schrittleiste; leer, solange nichts gewählt ist */
export function stepSummary(step: WizardStep, context: SummaryContext): string {
  return SUMMARIES[step](context);
}

function skillCount({ draft, resolved, t }: SummaryContext): string {
  const { classSkills, extraSkills } = draft.build;
  const count = new Set([...(resolved.background?.skillProficiencies ?? []), ...classSkills, ...extraSkills]).size;
  return count === 0 ? '' : t('characters.wizard.skillCount', { count });
}

function optionalName<T extends { readonly name: string }>(choice: BuildChoice<T> | null): string | null {
  return choice === null ? null : choiceName(choice);
}
