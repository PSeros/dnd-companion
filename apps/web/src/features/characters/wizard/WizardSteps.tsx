import { useTranslations } from 'next-intl';
import { StepList } from '../components/StepList';
import type { StepStatus, WizardStep } from './wizardDraft';

/** Die Schritte des Wizards mit Status und bisher Gewähltem */
export function WizardSteps(props: {
  readonly steps: readonly WizardStep[];
  readonly statusOf: (step: WizardStep) => StepStatus;
  readonly summaryOf: (step: WizardStep) => string;
  readonly onSelect: (step: WizardStep) => void;
}) {
  const t = useTranslations('characters.wizard');
  return (
    <StepList
      label={t('stepsLabel')}
      steps={props.steps.map((step) => ({
        key: step,
        label: t(`steps.${step}`),
        summary: props.summaryOf(step),
        status: props.statusOf(step),
      }))}
      onSelect={props.onSelect}
    />
  );
}
