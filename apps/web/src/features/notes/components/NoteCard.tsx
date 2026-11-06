'use client';

import type { NoteView } from '@dnd/application';
import { plainExcerpt, type TaskChange } from '@dnd/domain';
import { Pencil, Pin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { FormState } from '../../shared/formState';
import { audienceOptionOf } from '../../wiki/audienceOption';
import { DeleteWikiButton } from '../../wiki/components/DeleteWikiButton';
import { VISIBILITY_ICONS } from '../../wiki/components/VisibilityIcon';
import type { WikiLinkTargets } from '../../wiki/wikiLinkTargets';
import { deleteNoteAction, setNotePinnedAction, setNoteTaskAction } from '../actions';
import { NoteMarkdown } from './NoteMarkdown';

const NAME_LENGTH = 60;
/** Wer eine Maus hat, sieht die Knöpfe erst über der Karte; auf dem Handy stehen sie immer da. */
const HOVER_ONLY = '[@media(hover:hover)]:opacity-0 group-focus-within:opacity-100! group-hover:opacity-100!';

interface NoteTarget {
  readonly campaignId: string;
  readonly noteId: string;
}

export function NoteCard(props: {
  readonly campaignId: string;
  readonly note: NoteView;
  readonly targets: WikiLinkTargets;
  readonly gmUserId: string | null;
  readonly onEdit: () => void;
}) {
  const { note, campaignId } = props;
  const target = { campaignId, noteId: note.id };
  const [error, setError] = useState<string | null>(null);
  const report = (state: FormState) => setError(state.status === 'error' ? state.message : null);
  const onTask = async (task: TaskChange) => report(await setNoteTaskAction(target, task));
  return (
    <article
      aria-label={note.title === '' ? plainExcerpt(note.body, NAME_LENGTH) : note.title}
      className={cn(
        'group mb-3 flex break-inside-avoid flex-col gap-1 rounded-xl border bg-card px-3.5 py-3',
        note.pinned && 'border-buff-border',
      )}
    >
      <div className="flex items-start gap-2">
        <h2 className="min-w-0 flex-1 font-semibold break-words text-heading">{note.title}</h2>
        <NotePin note={note} target={target} onResult={report} />
      </div>
      {note.body !== '' && (
        <div className="[&_.note-task-item]:relative [&_.note-task-item]:my-0.5 [&_.note-task-item]:list-none [&_.note-task-item]:pl-6 [&_.prose_ul]:my-1 [&_.prose_ul:has(>.note-task-item)]:pl-0 [&_.prose>*:last-child]:mb-0">
          <NoteMarkdown campaignId={campaignId} targets={props.targets} body={note.body} onTask={onTask} />
        </div>
      )}
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <NoteFooter note={note} target={target} gmUserId={props.gmUserId} onEdit={props.onEdit} />
    </article>
  );
}

/** Anpinnen darf nur der Verfasser; alle anderen sehen bloß, dass die Notiz angepinnt ist. */
function NotePin(props: {
  readonly note: NoteView;
  readonly target: NoteTarget;
  readonly onResult: (state: FormState) => void;
}) {
  const t = useTranslations('notes');
  const { note } = props;
  const [pinning, startPinning] = useTransition();
  if (!note.own) {
    return note.pinned && <Pin role="img" aria-label={t('pinned')} className="size-4 fill-current text-primary" />;
  }
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={t('pin')}
      aria-pressed={note.pinned}
      title={t('pin')}
      disabled={pinning}
      onClick={() => startPinning(async () => props.onResult(await setNotePinnedAction(props.target, !note.pinned)))}
      className={cn('-mt-1.5 -mr-1.5 size-8', note.pinned ? 'text-primary' : HOVER_ONLY)}
    >
      <Pin aria-hidden className={cn(note.pinned && 'fill-current')} />
    </Button>
  );
}

function NoteFooter(props: {
  readonly note: NoteView;
  readonly target: NoteTarget;
  readonly gmUserId: string | null;
  readonly onEdit: () => void;
}) {
  const t = useTranslations('notes');
  const tVisibility = useTranslations('wiki.visibility');
  const { note } = props;
  const option = audienceOptionOf(note, props.gmUserId);
  const Icon = VISIBILITY_ICONS[option];
  return (
    <div className="mt-1 flex min-h-8 flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
      <Icon aria-hidden className="size-3.5" />
      <span className="min-w-0 flex-1">{tVisibility(option)}</span>
      <span className={cn('flex items-center has-[[data-confirming]]:opacity-100!', HOVER_ONLY)}>
        {note.own && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t('editAction')}
            title={t('editAction')}
            onClick={props.onEdit}
            className="size-8"
          >
            <Pencil aria-hidden />
          </Button>
        )}
        {note.canDelete && (
          <DeleteWikiButton iconOnly label={t('delete')} action={() => deleteNoteAction(props.target)} />
        )}
      </span>
      <span>{note.own ? t('you') : (note.authorName ?? t('unknownAuthor'))}</span>
    </div>
  );
}
