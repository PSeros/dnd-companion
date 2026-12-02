'use client';

import { wikilinkKey } from '@dnd/domain';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { type ReactNode, useState } from 'react';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { cn } from '@/lib/utils';
import type { WikilinkPreview } from '../editor/wikilinkHover';
import { loadWikiLinkPreview } from '../wikiLinkClient';
import { wikiLinkHref, type WikiLinkTargets } from '../wikiLinkTargets';

/** Ein Link im gelesenen Text. Führt er ins Leere, legt ein Klick die Seite an; die Vorschau kommt gefiltert vom Server. */
export function WikiLink(props: {
  readonly campaignId: string;
  readonly targets: WikiLinkTargets;
  readonly title: string;
  readonly children: ReactNode;
}) {
  const { href, missing } = wikiLinkHref(props.campaignId, {
    targets: props.targets,
    key: wikilinkKey(props.title),
    title: props.title,
  });
  const [preview, setPreview] = useState<WikilinkPreview | null>(null);
  const link = (
    <Link
      href={href as Route}
      data-missing={missing}
      className={cn(
        'border-b border-dotted no-underline hover:border-solid',
        missing ? 'border-muted-foreground text-muted-foreground!' : 'border-primary text-primary hover:text-heading',
      )}
    >
      {props.children}
    </Link>
  );
  if (missing) {
    return link;
  }
  const load = (open: boolean) => {
    if (open && preview === null) {
      void loadWikiLinkPreview(props.campaignId, props.title).then(setPreview);
    }
  };
  return (
    <HoverCard openDelay={250} closeDelay={120} onOpenChange={load}>
      <HoverCardTrigger asChild>{link}</HoverCardTrigger>
      {preview !== null && (
        <HoverCardContent align="start" className="w-80 border-buff-border bg-popover p-3 shadow-2xl shadow-black/60">
          <strong className="block text-heading">{preview.title}</strong>
          <small className="block text-muted-foreground">{preview.subtitle}</small>
          <p className="mt-1 text-sm leading-relaxed">{preview.excerpt}</p>
        </HoverCardContent>
      )}
    </HoverCard>
  );
}
