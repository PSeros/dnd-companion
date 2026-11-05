import { cn } from '@/lib/utils';

const CONTROL =
  'inline-flex items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50';

const TONES = {
  neutral: 'border-input bg-muted text-foreground hover:border-primary/50 hover:bg-accent',
  damage:
    'border-condition-border bg-condition text-condition-foreground hover:border-condition-foreground/60 hover:bg-condition/70',
  heal: 'border-hp-high/40 bg-hp-high/10 text-hp-high hover:border-hp-high hover:bg-hp-high/20',
  buff: 'border-buff-border bg-buff text-buff-foreground hover:border-primary hover:bg-buff/70',
  ghost: 'border-transparent text-muted-foreground hover:bg-accent hover:text-foreground',
  primary: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/90',
} as const;

export type ControlTone = keyof typeof TONES;

/** Quadratische Icon-Knöpfe, groß genug zum Tippen am Tisch */
export function iconButton(tone: ControlTone): string {
  return cn(CONTROL, 'size-11 shrink-0', TONES[tone]);
}

/** Knöpfe mit Text und optionalem Icon */
export function textButton(tone: ControlTone): string {
  return cn(CONTROL, 'h-11 gap-2 px-3.5 font-bold whitespace-nowrap', TONES[tone]);
}

/** Eingabefelder: dieselbe Rückmeldung wie die Knöpfe */
export const INPUT_FEEDBACK =
  'transition-colors hover:border-primary/50 focus-visible:border-primary focus-visible:outline-none';
