'use client';

import type { SessionContributionView, WikiPageSummary } from '@dnd/application';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { type AudienceMember, AudiencePicker } from '../../wiki/components/AudiencePicker';
import { EditorToolbar } from '../../wiki/components/EditorToolbar';
import { type EditorMode, MarkdownEditor, type MarkdownEditorHandle } from '../../wiki/editor/MarkdownEditor';
import { addContributionAction, updateContributionAction } from '../actions';
import type { AudienceValue } from '../../wiki/audienceOption';
import { useWikiLinkLookup } from '../../wiki/useWikiLinkLookup';

const NO_KNOWN_LINKS: readonly string[] = [];

/** Beitrag schreiben oder ändern; die Sichtbarkeit gilt mit dem Speichern. */
export function ContributionForm(props: {
  readonly context: {
    readonly campaignId: string;
    readonly sessionId: string;
    readonly pages: readonly WikiPageSummary[];
    readonly members: readonly AudienceMember[];
    readonly gmUserId: string | null;
    readonly canWriteSecrets: boolean;
  };
  readonly existing: SessionContributionView | null;
  readonly onDone: () => void;
}) {
  const t = useTranslations('sessions.contribution');
  const router = useRouter();
  const { context, existing } = props;
  const editor = useRef<MarkdownEditorHandle>(null);
  const body = useRef(existing?.body ?? '');
  const [mode, setMode] = useState<EditorMode>('view');
  const [audience, setAudience] = useState<AudienceValue>({
    visibility: existing?.visibility ?? 'party',
    sharedWith: existing?.sharedWith ?? [],
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  const links = useWikiLinkLookup({ campaignId: context.campaignId, pages: context.pages, knownLinks: NO_KNOWN_LINKS });
  const target = { campaignId: context.campaignId, sessionId: context.sessionId };
  const save = () =>
    startSaving(async () => {
      const input = { body: body.current, ...audience };
      const state =
        existing === null
          ? await addContributionAction(target, input)
          : await updateContributionAction(
              { ...target, contributionId: existing.id, version: existing.version },
              input,
            );
      if (state.status === 'error') {
        setError(state.message);
        return;
      }
      props.onDone();
      router.refresh();
    });
  return (
    <section aria-label={t('text')} className="flex flex-col gap-2 rounded-xl border bg-card p-3">
      <EditorToolbar editor={editor} mode={mode} onModeChange={setMode} canWriteSecrets={context.canWriteSecrets} />
      <div className="[&_.cm-content]:min-h-24!">
        <MarkdownEditor
          handle={editor}
          initialValue={existing?.body ?? ''}
          mode={mode}
          ariaLabel={t('text')}
          {...links}
          onChange={(value) => {
            body.current = value;
          }}
        />
      </div>
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-end gap-2">
        <AudiencePicker value={audience} members={context.members} gmUserId={context.gmUserId} onChange={setAudience} />
        <Button type="button" variant="outline" onClick={props.onDone}>
          {t('cancel')}
        </Button>
        <Button type="button" disabled={saving} onClick={save}>
          {t('save')}
        </Button>
      </div>
    </section>
  );
}
