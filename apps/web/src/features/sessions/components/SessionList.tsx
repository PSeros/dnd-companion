'use client';

import type { PlaySessionSummary } from '@dnd/application';
import { ListTree, Plus } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { createPlaySessionAction } from '../actions';
import { formatPlayedOn } from '../sessionFormat';
import { playSessionHref } from '../sessionParams';

/** Die Chronik, neueste zuerst; auf dem Handy aufklappbar, damit die Session selbst vorn bleibt. */
export function SessionList(props: { readonly campaignId: string; readonly sessions: readonly PlaySessionSummary[] }) {
  const t = useTranslations('sessions');
  const params = useParams<{ sessionId?: string }>();
  // Ohne Session in der URL zeigt die Chronik die neueste.
  const currentId = params.sessionId ?? props.sessions[0]?.id;
  const [open, setOpen] = useState(false);
  return (
    <aside className="lg:w-64 lg:shrink-0">
      <Button
        type="button"
        variant="outline"
        className="mb-3 w-full lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <ListTree aria-hidden />
        {t('toggleList')}
      </Button>
      <nav aria-label={t('title')} className={cn('flex-col gap-2 lg:flex', open ? 'flex' : 'hidden')}>
        <NewSessionButton campaignId={props.campaignId} />
        <ol className="flex flex-col gap-1">
          {props.sessions.map((session) => (
            <li key={session.id}>
              <SessionLink campaignId={props.campaignId} session={session} current={currentId === session.id} />
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}

function SessionLink(props: {
  readonly campaignId: string;
  readonly session: PlaySessionSummary;
  readonly current: boolean;
}) {
  const t = useTranslations('sessions');
  const { session } = props;
  return (
    <Link
      href={playSessionHref(props.campaignId, session.id) as Route}
      aria-current={props.current ? 'page' : undefined}
      className={cn(
        'flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 hover:bg-accent',
        props.current && 'border-buff-border bg-secondary',
      )}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-buff-border bg-secondary font-display text-sm text-secondary-foreground">
        {session.number}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-heading">
          {session.title === '' ? t('name', { number: session.number }) : session.title}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          {formatPlayedOn(session.playedOn)}
          {session.inGameDay !== '' && ` · ${t('inGameDay', { day: session.inGameDay })}`}
        </span>
      </span>
    </Link>
  );
}

export function NewSessionButton(props: { readonly campaignId: string }) {
  const t = useTranslations('sessions');
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const create = () =>
    startTransition(async () => {
      const state = await createPlaySessionAction(props.campaignId);
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <>
      <Button type="button" onClick={create} disabled={pending}>
        <Plus aria-hidden />
        {t('new')}
      </Button>
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </>
  );
}
