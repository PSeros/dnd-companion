'use client';

import type { NoteView, WikiPageSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { SaveOutcome } from '../../shared/saveOutcome';
import type { AudienceValue } from '../../wiki/audienceOption';
import { type AudienceMember, AudiencePicker } from '../../wiki/components/AudiencePicker';
import { ConflictBanner } from '../../wiki/components/ConflictBanner';
import { EditorToolbar } from '../../wiki/components/EditorToolbar';
import { LazyMarkdownEditor } from '../../wiki/editor/LazyMarkdownEditor';
import type { EditorMode, MarkdownEditorHandle } from '../../wiki/editor/MarkdownEditor';
import { useWikiLinkLookup } from '../../wiki/useWikiLinkLookup';
import { createNoteAction, overwriteNoteAction, saveNoteAction } from '../actions';

export interface NoteEditContext {
  readonly campaignId: string;
  readonly pages: readonly WikiPageSummary[];
  readonly knownLinks: readonly string[];
  readonly members: readonly AudienceMember[];
  readonly gmUserId: string | null;
  readonly canWriteSecrets: boolean;
}

const NEW_NOTE_AUDIENCE: AudienceValue = { visibility: 'private', sharedWith: [] };

/**
 * Neue Notizen sind privat, bis ihr Verfasser etwas anderes wählt. Wird nur für die Dauer des Schreibens eingehängt.
 * Geänderter Text geht nicht durch einen Klick daneben oder Esc verloren, nur über „Abbrechen“.
 */
export function NoteDialog(props: {
  readonly context: NoteEditContext;
  readonly existing: NoteView | null;
  readonly onDone: () => void;
}) {
  const t = useTranslations('notes');
  const { context, existing } = props;
  const editor = useRef<MarkdownEditorHandle>(null);
  const [mode, setMode] = useState<EditorMode>('view');
  const draft = useNoteDraft(props);
  const links = useWikiLinkLookup({
    campaignId: context.campaignId,
    pages: context.pages,
    knownLinks: context.knownLinks,
  });
  const keepOpenWhenDirty = (event: Event) => {
    if (draft.dirty) {
      event.preventDefault();
    }
  };
  return (
    <Dialog open onOpenChange={(open) => !open && props.onDone()}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={false}
        onEscapeKeyDown={keepOpenWhenDirty}
        onInteractOutside={keepOpenWhenDirty}
        className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl"
      >
        <DialogTitle>{t(existing === null ? 'new' : 'edit')}</DialogTitle>
        <Input
          aria-label={t('fields.title')}
          placeholder={t('fields.title')}
          value={draft.title}
          onChange={(event) => draft.changeTitle(event.target.value)}
        />
        <EditorToolbar
          editor={editor}
          mode={mode}
          onModeChange={setMode}
          canWriteSecrets={context.canWriteSecrets}
          withTasks
        />
        <div className="[&_.cm-content]:min-h-40!">
          <LazyMarkdownEditor
            handle={editor}
            initialValue={draft.initialBody}
            mode={mode}
            ariaLabel={t('fields.text')}
            {...links}
            onChange={draft.changeBody}
          />
        </div>
        {draft.error !== null && (
          <p role="alert" className="text-sm text-destructive">
            {draft.error}
          </p>
        )}
        {draft.conflict && (
          <ConflictBanner
            disabled={draft.saving}
            onReload={() => window.location.reload()}
            onKeepMine={draft.overwrite}
          />
        )}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <AudiencePicker
            value={draft.audience}
            members={context.members}
            gmUserId={context.gmUserId}
            onChange={draft.changeAudience}
          />
          <Button type="button" variant="outline" onClick={props.onDone}>
            {t('cancel')}
          </Button>
          <Button type="button" disabled={draft.saving} onClick={draft.save}>
            {t('save')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function useNoteDraft(props: {
  readonly context: NoteEditContext;
  readonly existing: NoteView | null;
  readonly onDone: () => void;
}) {
  const { existing, onDone } = props;
  const { campaignId } = props.context;
  const [initial] = useState(() => initialDraft(existing));
  const body = useRef(initial.body);
  const [title, setTitle] = useState(initial.title);
  const [audience, setAudience] = useState<AudienceValue>(initial.audience);
  const [dirty, setDirty] = useState(false);
  const [conflict, setConflict] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  const content = () => ({ title, body: body.current, ...audience });
  const finish = (attempt: () => Promise<SaveOutcome>) =>
    startSaving(async () => {
      const outcome = await attempt();
      if (outcome.status === 'saved') {
        onDone();
        return;
      }
      setConflict(outcome.status === 'conflict');
      setError(outcome.status === 'error' ? outcome.message : null);
    });
  const whenChanged =
    <T,>(apply: (value: T) => void) =>
    (value: T) => {
      apply(value);
      setDirty(true);
    };
  return {
    title,
    audience,
    initialBody: initial.body,
    dirty,
    saving,
    error,
    conflict: conflict || (existing !== null && existing.version !== initial.version),
    changeTitle: whenChanged(setTitle),
    changeBody: (value: string) => {
      body.current = value;
      setDirty(true);
    },
    changeAudience: whenChanged(setAudience),
    save: () =>
      finish(() =>
        existing === null
          ? createNoteAction(campaignId, content())
          : saveNoteAction({ campaignId, noteId: existing.id }, { content: content(), version: initial.version }),
      ),
    overwrite: () => {
      if (existing !== null) {
        finish(() => overwriteNoteAction({ campaignId, noteId: existing.id }, content()));
      }
    },
  };
}

function initialDraft(existing: NoteView | null) {
  if (existing === null) {
    return { title: '', body: '', audience: NEW_NOTE_AUDIENCE, version: 0 };
  }
  const { title, body, visibility, sharedWith, version } = existing;
  return { title, body, audience: { visibility, sharedWith }, version };
}
