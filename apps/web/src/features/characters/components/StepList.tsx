import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export type StepStatus = 'done' | 'open' | 'current';

export interface StepEntry<S extends string> {
  readonly key: S;
  readonly label: string;
  readonly summary: string;
  readonly status: StepStatus;
}

/**
 * Schritte links: Nummer bzw. Haken, Name und das bisher Gewählte; jeder Schritt ist direkt anwählbar. Auf
 * schmalen Bildschirmen eine waagrechte Reihe ohne Zusammenfassung, damit der Schritt selbst oben bleibt.
 */
export function StepList<S extends string>(props: {
  readonly label: string;
  readonly steps: readonly StepEntry<S>[];
  readonly onSelect: (step: S) => void;
}) {
  return (
    <nav aria-label={props.label} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:px-0">
      {props.steps.map(({ key, label, summary, status }, index) => (
        <button
          key={key}
          type="button"
          onClick={() => props.onSelect(key)}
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
            <span className="text-sm font-medium whitespace-nowrap lg:text-base">{label}</span>
            <span className="hidden truncate text-xs text-muted-foreground lg:block">{summary}</span>
          </span>
        </button>
      ))}
    </nav>
  );
}
