import { cn } from '@/lib/utils';

// Bewusst außerhalb der Client-Komponenten: Aus einem 'use client'-Modul kommen in Server-Komponenten nur Verweise an.

/** Kleine Knöpfe −/+ für die Anzahl */
export const STEPPER_BUTTON =
  'inline-flex size-7 items-center justify-center rounded-md border bg-background text-sm hover:border-primary/50';

/** Pillen für Einstimmen, Orte und Ähnliches */
export const PILL_BUTTON = cn(
  'inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors',
  'hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-secondary aria-pressed:text-secondary-foreground',
);
