import { cn } from '@/lib/utils';

export const SECTION = 'space-y-4 rounded-2xl border bg-card p-4 sm:p-5';
export const SECTION_TITLE = 'font-display text-base font-semibold tracking-wide text-heading';
export const FIELD = 'flex min-w-0 flex-col gap-1.5 text-xs text-muted-foreground';
export const SELECT = 'h-9 min-w-0 rounded-md border bg-background px-2 text-sm text-foreground';
export const CHECK = 'inline-flex items-center gap-2 text-sm text-foreground';
export const CHIP = cn(
  'inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-sm text-muted-foreground transition-colors',
  'hover:border-primary/40 aria-pressed:border-buff-border aria-pressed:bg-secondary aria-pressed:text-secondary-foreground',
);
