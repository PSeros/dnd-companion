'use client';

import type { BuildOptions } from '@dnd/application';
import {
  type AbilityScoreRoll,
  buildProblems,
  computeSheet,
  type Edition,
  finalAbilityScores,
  freshCharacterState,
  resolveBuild,
  rulesetFor,
  sheetInputOf,
} from '@dnd/domain';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { createCharacterAction, rollAbilityScoresAction, updateCharacterAction } from '../actions';
import { SheetPreview } from './SheetPreview';
import { AbilitiesStep } from './steps/AbilitiesStep';
import { BackgroundStep } from './steps/BackgroundStep';
import { ClassStep } from './steps/ClassStep';
import { EditionStep } from './steps/EditionStep';
import { ReviewStep } from './steps/ReviewStep';
import { SkillsStep } from './steps/SkillsStep';
import { SpeciesStep } from './steps/SpeciesStep';
import type { StepProps } from './steps/stepProps';
import { WizardSteps } from './WizardSteps';
import {
  EDIT_STEPS,
  NEW_DRAFT,
  stepStatus,
  WIZARD_STEPS,
  type WizardDraft,
  type WizardStep,
  withAbilityScores,
} from './wizardDraft';
import { draftSummary, stepSummary } from './wizardLabels';

/** Beim Bearbeiten genügt die Regelversion des Charakters. */
export type WizardOptions = Readonly<Partial<Record<Edition, BuildOptions>>>;

/** Ein vorhandener Charakter im Wizard: sein bisheriger Stand */
export interface WizardEditing {
  readonly characterId: string;
  readonly draft: WizardDraft;
}

/**
 * Charakterbau in Schritten: links die Schritte, in der Mitte der aktuelle, rechts der mitrechnende Bogen. Beim
 * Bearbeiten fehlt die Regelversion, und jeder Schritt gilt schon als gesehen.
 */
export function CharacterWizard(props: { readonly options: WizardOptions; readonly editing: WizardEditing | null }) {
  const t = useTranslations();
  const { editing } = props;
  const start = startOf(editing);
  const { steps } = start;
  const [draft, setDraft] = useState(start.draft);
  const [step, setStep] = useState<WizardStep>(start.step);
  const [visited, setVisited] = useState<ReadonlySet<WizardStep>>(start.visited);
  const [rolls, setRolls] = useState<readonly AbilityScoreRoll[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const editionOptions = optionsFor(props.options, draft.edition);
  const resolved = useMemo(() => resolveBuild(draft.build, editionOptions.catalog), [draft.build, editionOptions]);
  const problems = useMemo(() => buildProblems(resolved), [resolved]);
  const sheet = useMemo(() => {
    const input = sheetInputOf(resolved);
    return input === null ? null : computeSheet(input, freshCharacterState(0), rulesetFor(draft.edition));
  }, [resolved, draft.edition]);

  const go = (next: WizardStep) => {
    setVisited((seen) => new Set([...seen, step, next]));
    setStep(next);
  };
  const roll = () =>
    startTransition(async () => {
      const results = await rollAbilityScoresAction();
      setRolls(results);
      const [str, dex, con, int, wis, cha] = results.map((result) => result.total);
      setDraft((current) =>
        withAbilityScores(current, {
          strength: str ?? 10,
          dexterity: dex ?? 10,
          constitution: con ?? 10,
          intelligence: int ?? 10,
          wisdom: wis ?? 10,
          charisma: cha ?? 10,
        }),
      );
    });
  const rename = (name: string) => setDraft((current) => ({ ...current, name }));
  const save = () =>
    startTransition(async () => {
      const state = await saveDraft(draft, editing);
      setError(state.status === 'error' ? state.message : null);
    });

  const stepProps: StepProps = { draft, options: editionOptions, resolved, onChange: setDraft };
  const index = steps.indexOf(step);
  const previous = steps[index - 1];
  const next = steps[index + 1];
  return (
    <div className="flex flex-wrap items-start gap-6 lg:gap-8">
      <div className="w-full lg:w-60 lg:shrink-0">
        <WizardSteps
          steps={steps}
          statusOf={(candidate) => stepStatus(candidate, { current: step, visited, problems })}
          summaryOf={(candidate) => stepSummary(candidate, { draft, resolved, t })}
          onSelect={go}
        />
      </div>
      <section aria-labelledby="step-title" className="min-w-0 flex-[999_1_28rem] space-y-6">
        <header>
          <p className="text-sm text-buff-foreground">
            {t('characters.wizard.progress', { step: index + 1, total: steps.length })}
          </p>
          <h1 id="step-title" className="mt-1 text-3xl font-semibold">
            {t(`characters.wizard.titles.${step}`)}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {t(`characters.wizard.intro.${step}`, { edition: draft.edition })}
          </p>
        </header>
        {step === 'edition' && <EditionStep {...stepProps} />}
        {step === 'species' && <SpeciesStep {...stepProps} />}
        {step === 'class' && <ClassStep {...stepProps} />}
        {step === 'background' && <BackgroundStep {...stepProps} />}
        {step === 'abilities' && <AbilitiesStep {...stepProps} rolls={rolls} onRoll={roll} rolling={pending} />}
        {step === 'skills' && <SkillsStep {...stepProps} />}
        {step === 'review' && (
          <ReviewStep
            {...stepProps}
            problems={problems}
            onGo={go}
            onSubmit={save}
            submitLabel={t(start.submitLabel)}
            pending={pending}
            error={error}
            onNameChange={rename}
          />
        )}
        <div className="flex flex-wrap justify-between gap-3 border-t pt-4">
          {previous === undefined ? (
            <span />
          ) : (
            <Button type="button" variant="outline" onClick={() => go(previous)}>
              <ArrowLeft aria-hidden />
              {t('characters.wizard.back')}
            </Button>
          )}
          {next !== undefined && (
            <Button type="button" onClick={() => go(next)}>
              {t('characters.wizard.next', { step: t(`characters.wizard.steps.${next}`) })}
              <ArrowRight aria-hidden />
            </Button>
          )}
        </div>
      </section>
      <div className="w-full flex-[1_1_17rem] lg:max-w-80">
        <SheetPreview
          name={draft.name}
          onNameChange={rename}
          summary={draftSummary(draft)}
          scores={finalAbilityScores(resolved)}
          sheet={sheet}
        />
      </div>
    </div>
  );
}

/** Ein neuer Charakter beginnt bei der Regelversion; ein vorhandener bei seinem Volk, alles schon gesehen. */
function startOf(editing: WizardEditing | null) {
  if (editing === null) {
    return {
      steps: WIZARD_STEPS,
      draft: NEW_DRAFT,
      step: 'edition',
      visited: new Set<WizardStep>(['edition']),
      submitLabel: 'characters.wizard.create',
    } as const;
  }
  return {
    steps: EDIT_STEPS,
    draft: editing.draft,
    step: 'species',
    visited: new Set<WizardStep>(EDIT_STEPS),
    submitLabel: 'characters.wizard.saveChanges',
  } as const;
}

function saveDraft(draft: WizardDraft, editing: WizardEditing | null) {
  return editing === null ? createCharacterAction(draft) : updateCharacterAction(editing.characterId, draft);
}

/** Beim Bearbeiten liegt nur die Regelversion des Charakters vor. */
function optionsFor(options: WizardOptions, edition: Edition): BuildOptions {
  return (
    options[edition] ?? {
      edition,
      catalog: { classes: [], species: [], backgrounds: [], features: [] },
      subclasses: {},
    }
  );
}
