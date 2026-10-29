import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Ein An/Aus-Chip für Mehrfachauswahl (Fertigkeiten, Attribute) */
export function ToggleChip(props: {
  readonly label: string;
  readonly checked: boolean;
  readonly onToggle: () => void;
  readonly disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={props.checked}
      disabled={props.disabled}
      onClick={props.onToggle}
      className={cn(
        'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors disabled:opacity-40',
        props.checked ? 'border-primary bg-secondary text-secondary-foreground' : 'hover:border-primary/50',
      )}
    >
      {props.checked && <Check aria-hidden className="size-3.5" />}
      {props.label}
    </button>
  );
}
