import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Eine wählbare Karte; `custom` kennzeichnet den freien Modus (eigener Eintrag) mit gestricheltem Rahmen,
 * `disabled` eine Wahl, deren Voraussetzung fehlt.
 */
export function ChoiceCard(props: {
  readonly title: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
  readonly custom?: boolean;
  readonly disabled?: boolean;
  readonly children?: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={props.selected}
      disabled={props.disabled}
      onClick={props.onSelect}
      className={cn(
        'flex h-full min-h-20 min-w-0 flex-col items-start rounded-xl border p-4 text-left transition-colors disabled:opacity-45',
        props.selected ? 'border-primary bg-secondary' : 'bg-card enabled:hover:border-primary/50',
        props.custom === true && !props.selected && 'border-dashed bg-transparent',
      )}
    >
      <span className="max-w-full font-display text-base font-semibold break-words hyphens-auto text-heading">
        {props.title}
      </span>
      {props.children !== undefined && (
        <span className="mt-1 max-w-full text-sm break-words hyphens-auto text-muted-foreground">{props.children}</span>
      )}
    </button>
  );
}

/** `className` setzt eine andere Spaltenzahl, etwa für viele kurze Karten. */
export function ChoiceGrid(props: {
  readonly label: string;
  readonly className?: string;
  readonly children: ReactNode;
}) {
  const { label, children } = props;
  return (
    <div role="group" aria-label={label} className={cn('grid gap-3 sm:grid-cols-2 xl:grid-cols-3', props.className)}>
      {children}
    </div>
  );
}
