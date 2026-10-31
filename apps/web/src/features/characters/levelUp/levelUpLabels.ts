import { featIncreases, type LevelFeat } from '@dnd/domain';
import { signed } from '../wizard/wizardLabels';
import type { LevelUpComparison } from './levelUpComparison';
import { learnedCounts, type LevelUpDraft, type LevelUpStep } from './levelUpDraft';
import type { LevelUpInput } from './levelUpInput';

type Translate = (key: string, values?: Record<string, string | number>) => string;

interface SummaryContext {
  readonly draft: LevelUpDraft;
  readonly comparison: LevelUpComparison;
  readonly input: LevelUpInput;
  readonly t: Translate;
}

const SUMMARIES: Readonly<Record<LevelUpStep, (context: SummaryContext) => string>> = {
  class: classSummary,
  subclass: ({ draft, t }) => draft.levelUp.subclass ?? t('characters.levelUp.open'),
  feat: ({ draft, t }) =>
    draft.levelUp.feat === null ? t('characters.levelUp.open') : featSummary(draft.levelUp.feat, t),
  options: ({ comparison, t }) => {
    const open = comparison.choices.filter(
      (demand) => demand.picks.length < Math.min(demand.count, demand.options.length),
    );
    return open.length === 0 ? t('characters.levelUp.optionsDone') : t('characters.levelUp.open');
  },
  spells: ({ draft, input, t }) => {
    const learned = learnedCounts(draft.learn, input.spells);
    const count = learned.cantrips + learned.spells;
    return count === 0 ? t('characters.levelUp.open') : t('characters.levelUp.spellsSummary', { count });
  },
};

/** Was ein Schritt bisher festlegt, für die Schrittleiste („Druide 4 · +7 TP“) */
export function stepSummary(step: LevelUpStep, context: SummaryContext): string {
  return SUMMARIES[step](context);
}

/** Die TP stehen erst dabei, wenn sie feststehen (fester Wert oder Wurf). */
function classSummary({ draft, comparison, t }: SummaryContext): string {
  const { demands, before, after } = comparison;
  const name = `${demands.characterClass.name} ${demands.classLevel}`;
  if (draft.hitPointMode !== 'fixed' && draft.levelUp.hitPointRoll === null) {
    return name;
  }
  const gained = after.sheet.hitPoints.maximum - (before?.sheet.hitPoints.maximum ?? 0);
  return t('characters.levelUp.classSummary', { name, hitPoints: signed(gained) });
}

/** „Attributswerterhöhung · WEI +2“ */
export function featSummary(feat: LevelFeat, t: Translate): string {
  const name = feat.kind === 'feat' ? feat.name : t('characters.levelUp.abilityScoreImprovement');
  const increases = featIncreases(feat).map(
    ([ability, amount]) => `${t(`characters.abilityShort.${ability}`)} +${amount}`,
  );
  return [name, ...increases].join(' · ');
}
