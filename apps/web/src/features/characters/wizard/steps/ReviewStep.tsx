import { ABILITIES, type BuildProblem, BUILD_PROBLEMS, finalAbilityScores, skillProficienciesOf } from '@dnd/domain';
import { AlertCircle, Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { skillsText } from '../../../compendium/presenters/characterOptionLabels';
import type { WizardStep } from '../wizardDraft';
import { draftSummary } from '../wizardLabels';
import type { StepProps } from './stepProps';

/** Überblick vor dem Anlegen bzw. Speichern: was fehlt, führt mit einem Klick zum passenden Schritt. */
export function ReviewStep(
  props: StepProps & {
    readonly problems: readonly BuildProblem[];
    readonly spellsOpen: boolean;
    readonly onGo: (step: WizardStep) => void;
    readonly onSubmit: () => void;
    readonly submitLabel: string;
    readonly pending: boolean;
    readonly error: string | null;
    readonly onNameChange: (name: string) => void;
  },
) {
  const t = useTranslations();
  const nameMissing = props.draft.name.trim() === '';
  const ready = props.problems.length === 0 && !props.spellsOpen && !nameMissing;
  return (
    <div className="space-y-6">
      <div className="max-w-md space-y-1.5">
        <Label htmlFor="review-name">{t('characters.wizard.characterName')}</Label>
        <Input
          id="review-name"
          value={props.draft.name}
          maxLength={80}
          onChange={(event) => props.onNameChange(event.target.value)}
        />
      </div>
      <ReviewFacts {...props} />
      {ready ? (
        <p className="flex items-center gap-2 text-sm text-buff-foreground">
          <Check aria-hidden className="size-4" />
          {t('characters.wizard.ready')}
        </p>
      ) : (
        <OpenPoints
          problems={props.problems}
          spellsOpen={props.spellsOpen}
          nameMissing={nameMissing}
          onGo={props.onGo}
        />
      )}
      {props.error !== null && (
        <Alert variant="destructive">
          <AlertCircle aria-hidden />
          <AlertDescription>{props.error}</AlertDescription>
        </Alert>
      )}
      <Button type="button" size="lg" onClick={props.onSubmit} disabled={!ready || props.pending}>
        {props.submitLabel}
      </Button>
    </div>
  );
}

function ReviewFacts({ draft, resolved }: StepProps) {
  const t = useTranslations();
  const scores = finalAbilityScores(resolved);
  const subclass = draft.build.classes[0]?.subclass ?? null;
  return (
    <dl className="grid gap-x-6 gap-y-3 rounded-xl border bg-card p-5 sm:grid-cols-2">
      <Fact label={t('characters.wizard.summary')} value={draftSummary(draft) || '–'} />
      <Fact label={t('characters.wizard.steps.edition')} value={t(`editions.${draft.edition}`)} />
      <Fact
        label={t('characters.wizard.steps.abilities')}
        value={ABILITIES.map((ability) => `${t(`characters.abilityShort.${ability}`)} ${scores[ability]}`).join(' · ')}
      />
      <Fact label={t('characters.wizard.steps.skills')} value={skillsText(skillProficienciesOf(resolved), t) || '–'} />
      {subclass !== null && <Fact label={t('characters.wizard.subclass')} value={subclass} />}
    </dl>
  );
}

function OpenPoints(props: {
  readonly problems: readonly BuildProblem[];
  readonly spellsOpen: boolean;
  readonly nameMissing: boolean;
  readonly onGo: (step: WizardStep) => void;
}) {
  const t = useTranslations();
  return (
    <section aria-labelledby="open-points" className="space-y-3">
      <h2 id="open-points" className="text-lg font-semibold">
        {t('characters.wizard.openPoints')}
      </h2>
      <ul className="divide-y rounded-xl border bg-card">
        {props.nameMissing && <OpenPoint message={t('characters.problems.nameMissing')} />}
        {props.problems.map((problem) => (
          <OpenPoint
            key={problem}
            message={t(`characters.problems.${problem}`)}
            action={t('characters.wizard.goTo', { step: t(`characters.wizard.steps.${BUILD_PROBLEMS[problem]}`) })}
            onAction={() => props.onGo(BUILD_PROBLEMS[problem])}
          />
        ))}
        {props.spellsOpen && (
          <OpenPoint
            message={t('characters.wizard.spellsOpen')}
            action={t('characters.wizard.goTo', { step: t('characters.wizard.steps.spells') })}
            onAction={() => props.onGo('spells')}
          />
        )}
      </ul>
    </section>
  );
}

function Fact({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs tracking-wider text-muted-foreground uppercase">{label}</dt>
      <dd className="text-heading">{value}</dd>
    </div>
  );
}

function OpenPoint(props: { readonly message: string; readonly action?: string; readonly onAction?: () => void }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
      <span>{props.message}</span>
      {props.action !== undefined && (
        <Button type="button" variant="link" size="sm" onClick={props.onAction} className="px-0">
          {props.action}
        </Button>
      )}
    </li>
  );
}
