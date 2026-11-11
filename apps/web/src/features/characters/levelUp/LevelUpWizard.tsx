'use client';

import { characterLevelOf, choosesSkills, levelUpProblems, picksOf, resolveBuild } from '@dnd/domain';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { StepList } from '../components/StepList';
import { levelUpAction } from './actions';
import { ClassLevelStep } from './ClassLevelStep';
import { FeatStep } from './FeatStep';
import { compareLevelUp, type LevelUpComparison, spellPlanOf } from './levelUpComparison';
import { type LevelUpDraft, type LevelUpStep, levelUpSteps, NEW_LEVEL_UP, stepDone } from './levelUpDraft';
import type { LevelUpInput } from './levelUpInput';
import { stepSummary } from './levelUpLabels';
import { newFeaturesAt, previewRows } from './levelUpPreview';
import { LevelUpSummary } from './LevelUpSummary';
import { OptionsStep } from './OptionsStep';
import { SpellsStep } from './SpellsStep';
import { SubclassStep } from './SubclassStep';

type Translate = ReturnType<typeof useTranslations>;

/**
 * Der Stufenaufstieg nach dem Vorbild von Baldur's Gate 3: links nur die Entscheidungen, die diese Stufe verlangt,
 * in der Mitte die aktuelle, rechts was sich ändert. Aufsteigen geht erst, wenn alles erledigt ist.
 */
export function LevelUpWizard({ input }: { readonly input: LevelUpInput }) {
  const t = useTranslations();
  const { character, options } = input;
  const { catalog } = options;
  const [draft, setDraft] = useState<LevelUpDraft>(NEW_LEVEL_UP);
  const [current, setCurrent] = useState<LevelUpStep>('class');
  const [visited, setVisited] = useState<ReadonlySet<LevelUpStep>>(new Set(['class']));
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const resolved = useMemo(() => resolveBuild(character.build, catalog), [character.build, catalog]);
  const comparison = useMemo(
    () => compareLevelUp(character, { catalog, levelUp: draft.levelUp }),
    [character, catalog, draft.levelUp],
  );
  const plan = useMemo(
    () => (comparison === null ? null : spellPlanOf(character, { comparison, options: input.spells })),
    [character, comparison, input.spells],
  );
  const problems = useMemo(() => levelUpProblems(resolved, draft.levelUp, catalog), [resolved, draft.levelUp, catalog]);
  const steps = levelUpSteps(comparison, plan);
  const step = steps.includes(current) ? current : 'class';
  const done = (candidate: LevelUpStep) => stepDone(candidate, { draft, problems, plan, options: input.spells });
  const go = (next: LevelUpStep) => {
    setVisited((seen) => new Set([...seen, step, next]));
    setCurrent(next);
  };
  const submit = () =>
    startTransition(async () => {
      const state = await levelUpAction(input.characterId, {
        levelUp: draft.levelUp,
        spells: { learn: draft.learn, forget: draft.forget },
      });
      setError(state.status === 'error' ? state.message : null);
    });
  const level = characterLevelOf(character.build) + 1;
  const index = steps.indexOf(step);
  const previous = steps[index - 1];
  const next = steps[index + 1];
  return (
    <div className="flex flex-wrap items-start gap-6 lg:gap-8">
      <div className="w-full lg:w-60 lg:shrink-0">
        <p className="mb-2 hidden font-display text-lg text-buff-foreground lg:block lg:px-3">
          {t('characters.levelUp.level', { level })}
        </p>
        <StepList
          label={t('characters.levelUp.stepsLabel')}
          steps={steps.map((key) => ({
            key,
            label: t(`characters.levelUp.steps.${key}`),
            summary: comparison === null ? '' : stepSummary(key, { draft, comparison, input, t }),
            status: key === step ? 'current' : visited.has(key) && done(key) ? 'done' : 'open',
          }))}
          onSelect={go}
        />
      </div>
      <section aria-labelledby="level-up-title" className="min-w-0 flex-[999_1_28rem] space-y-6">
        <header>
          <p className="text-sm text-buff-foreground">
            {t('characters.levelUp.progress', { step: index + 1, total: steps.length })}
          </p>
          <h1 id="level-up-title" className="mt-1 text-3xl font-semibold">
            {t(`characters.levelUp.steps.${step}`)}
          </h1>
        </header>
        {comparison === null ? (
          <p className="rounded-2xl border border-dashed p-6 text-muted-foreground">
            {t('characters.levelUp.unavailable')}
          </p>
        ) : (
          <StepContent step={step} input={input} draft={draft} comparison={comparison} onChange={setDraft} />
        )}
        <div className="flex flex-wrap justify-between gap-3 border-t pt-4">
          {previous === undefined ? (
            <span />
          ) : (
            <Button type="button" variant="outline" onClick={() => go(previous)}>
              <ArrowLeft aria-hidden />
              {t(`characters.levelUp.steps.${previous}`)}
            </Button>
          )}
          {next !== undefined && (
            <Button type="button" onClick={() => go(next)}>
              {t('characters.wizard.next', { step: t(`characters.levelUp.steps.${next}`) })}
              <ArrowRight aria-hidden />
            </Button>
          )}
        </div>
      </section>
      <div className="w-full flex-[1_1_17rem] lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:max-w-80 lg:overflow-y-auto">
        <LevelUpSummary
          name={character.name}
          classLine={comparison === null ? '' : classLine(comparison, t)}
          level={level}
          rows={comparison === null ? [] : previewRows(comparison, t)}
          features={
            comparison === null
              ? []
              : newFeaturesAt(input.classFeatures, {
                  demands: comparison.demands,
                  subclass: draft.levelUp.subclass ?? targetSubclass(input, draft),
                })
          }
          additions={additionsOf(draft, { input, comparison })}
          ready={comparison !== null && steps.every(done)}
          pending={pending}
          error={error}
          onSubmit={submit}
        />
      </div>
    </div>
  );
}

function StepContent(props: {
  readonly step: LevelUpStep;
  readonly input: LevelUpInput;
  readonly draft: LevelUpDraft;
  readonly comparison: LevelUpComparison;
  readonly onChange: (draft: LevelUpDraft) => void;
}) {
  const { input, comparison } = props;
  const resolved = useMemo(() => resolveBuild(input.character.build, input.options.catalog), [input]);
  const plan = useMemo(() => spellPlanOf(input.character, { comparison, options: input.spells }), [input, comparison]);
  const stepProps = { ...props, resolved };
  switch (props.step) {
    case 'class':
      return <ClassLevelStep {...stepProps} />;
    case 'subclass':
      return <SubclassStep {...stepProps} />;
    case 'feat':
      return <FeatStep {...stepProps} />;
    case 'options':
      return <OptionsStep {...stepProps} />;
    case 'spells':
      return plan === null ? null : <SpellsStep {...stepProps} plan={plan} />;
  }
}

function targetSubclass(input: LevelUpInput, draft: LevelUpDraft): string | null {
  const { target } = draft.levelUp;
  return target.kind === 'existing' ? (input.character.build.classes[target.index]?.subclass ?? null) : null;
}

/** „Druide 3 → 4“ oder für eine weitere Klasse „Kämpfer 1“ */
function classLine(comparison: LevelUpComparison, t: Translate): string {
  const { characterClass, classLevel } = comparison.demands;
  return classLevel === 1
    ? t('characters.levelUp.newClass', { name: characterClass.name })
    : t('characters.levelUp.classStep', { name: characterClass.name, from: classLevel - 1, to: classLevel });
}

/** Das gewählte Talent, neue Optionen (ohne Expertise) und neue Zauber für „Neu auf Stufe …“ */
function additionsOf(
  draft: LevelUpDraft,
  context: { readonly input: LevelUpInput; readonly comparison: LevelUpComparison | null },
): string[] {
  const { input, comparison } = context;
  const { feat } = draft.levelUp;
  const spells = draft.learn.flatMap((id) => input.spells.filter((option) => option.id === id).map(({ name }) => name));
  const options = (comparison?.choices ?? [])
    .filter((demand) => !choosesSkills(demand.choice.source))
    .flatMap((demand) => {
      const before = picksOf(input.character.build, demand.feature.id);
      return demand.picks.filter((pick) => !before.some(({ id }) => id === pick.id)).map(({ name }) => name);
    });
  return [...(feat?.kind === 'feat' ? [feat.name] : []), ...options, ...spells];
}
