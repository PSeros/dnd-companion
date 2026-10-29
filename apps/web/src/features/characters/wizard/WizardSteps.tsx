import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { type StepStatus, WIZARD_STEPS, type WizardStep } from './wizardDraft';

/**
 * Die Schritte links: Nummer bzw. Haken, Name und das bisher Gewählte; jeder Schritt ist direkt anwählbar. Auf
 * schmalen Bildschirmen eine waagrechte Reihe ohne Zusammenfassung, damit der Schritt selbst oben bleibt.
 */
export function WizardSteps(props: {
  readonly statusOf: (step: WizardStep) => StepStatus;
  readonly summaryOf: (step: WizardStep) => string;
  readonly onSelect: (step: WizardStep) => void;
}) {
  const t = useTranslations('characters.wizard');
  return (
    <nav
      aria-label={t('stepsLabel')}
      className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:px-0"
    >
      {WIZARD_STEPS.map((step, index) => {
        const status = props.statusOf(step);
        return (
          <button
            key={step}
            type="button"
            onClick={() => props.onSelect(step)}
            aria-current={status === 'current' ? 'step' : undefined}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-left transition-colors hover:bg-accent lg:gap-3 lg:px-3 lg:py-2.5',
              status === 'current' && 'border-buff-border bg-secondary text-secondary-foreground',
              status === 'open' && 'text-muted-foreground',
            )}
          >
            <span
              className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                status === 'done' && 'border-primary bg-primary text-primary-foreground',
                status === 'current' && 'border-primary text-buff-foreground',
              )}
            >
              {status === 'done' ? <Check aria-hidden className="size-4" /> : index + 1}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-medium whitespace-nowrap lg:text-base">{t(`steps.${step}`)}</span>
              <span className="hidden truncate text-xs text-muted-foreground lg:block">{props.summaryOf(step)}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
