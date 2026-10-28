'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function FilterChip(props: {
  readonly pressed: boolean;
  readonly onToggle: () => void;
  readonly children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={props.pressed}
      onClick={props.onToggle}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors',
        'text-muted-foreground hover:border-primary/40 hover:text-foreground',
        'aria-pressed:border-primary aria-pressed:bg-secondary aria-pressed:text-secondary-foreground',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-3.5',
      )}
    >
      {props.children}
    </button>
  );
}
