'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const WIDE_SEGMENTS: ReadonlySet<string | null> = new Set(['combat', 'wiki', 'sessions', 'notes']);

/** Kampf, Wiki, Sessions und Notizen brauchen mehrere Spalten nebeneinander: mehr Breite, und die große Abenteuer-Kopfzeile entfällt. */
export function CampaignFrame(props: {
  readonly sidebar: ReactNode;
  readonly header: ReactNode;
  readonly children: ReactNode;
}) {
  const wide = WIDE_SEGMENTS.has(useSelectedLayoutSegment());
  return (
    <div
      className={cn(
        'mx-auto flex flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10 lg:py-10',
        wide ? 'max-w-[110rem] lg:gap-6 lg:py-6' : 'max-w-7xl',
      )}
    >
      <aside className="lg:w-56 lg:shrink-0">
        <div className="lg:sticky lg:top-24">{props.sidebar}</div>
      </aside>
      <div className="min-w-0 flex-1">
        {!wide && props.header}
        {props.children}
      </div>
    </div>
  );
}
