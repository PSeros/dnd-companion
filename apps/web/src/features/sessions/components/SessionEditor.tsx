'use client';

import type { PlaySessionView, WikiPageSummary } from '@dnd/application';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConflictBanner } from '../../wiki/components/ConflictBanner';
import { EditorToolbar } from '../../wiki/components/EditorToolbar';
import { LeaveDialog } from '../../wiki/components/LeaveDialog';
import { type EditorMode, MarkdownEditor, type MarkdownEditorHandle } from '../../wiki/editor/MarkdownEditor';
import { useUnsavedGuard } from '../../wiki/useUnsavedGuard';
import { useWikiLinkLookup } from '../../wiki/useWikiLinkLookup';
import type { SaveOutcome } from '../../shared/saveOutcome';
import { overwritePlaySessionAction, savePlaySessionAction } from '../actions';
import { playSessionHref } from '../sessionParams';

/** Den Bericht schreibt jeder, den Rückblick nur die Spielleitung. Mitspieler bekommen dessen Feld gar nicht erst. */
export function SessionEditor(props: {
  readonly campaignId: string;
  readonly session: PlaySessionView;
  readonly pages: readonly WikiPageSummary[];
  readonly knownLinks: readonly string[];
  readonly canWriteSecrets: boolean;
}) {
  const t = useTranslations('sessions');
  const tEditor = useTranslations('wiki.editor');
  const router = useRouter();
  const { session } = props;
  const target = { campaignId: props.campaignId, sessionId: session.id };
  const readHref = playSessionHref(props.campaignId, session.id);
  const reportEditor = useRef<MarkdownEditorHandle>(null);
  const recapEditor = useRef<MarkdownEditorHandle>(null);
  const [baseVersion] = useState(session.version);
  const [mode, setMode] = useState<EditorMode>('view');
  const [recapMode, setRecapMode] = useState<EditorMode>('view');
  const [draft, setDraft] = useState({
    title: session.title,
    playedOn: session.playedOn,
    inGameDay: session.inGameDay,
    heroIds: session.heroIds as readonly string[],
    recap: session.recap,
    report: session.report,
  });
  const latest = useRef(draft);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conflict, setConflict] = useState(false);
  const [saving, startSaving] = useTransition();
  const guard = useUnsavedGuard(dirty);
  const links = useWikiLinkLookup({ campaignId: props.campaignId, pages: props.pages, knownLinks: props.knownLinks });

  const change = (update: Partial<typeof draft>) => {
    latest.current = { ...latest.current, ...update };
    setDraft(latest.current);
    setDirty(true);
  };
  const toggleHero = (id: string, present: boolean) =>
    change({ heroIds: present ? [...draft.heroIds, id] : draft.heroIds.filter((heroId) => heroId !== id) });
  const finish = (save: () => Promise<SaveOutcome>) =>
    startSaving(async () => {
      const outcome = await save();
      if (outcome.status === 'saved') {
        setDirty(false);
        router.push(readHref as Route);
        return;
      }
      setConflict(outcome.status === 'conflict');
      setError(outcome.status === 'error' ? outcome.message : null);
    });

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label={t('fields.title')}
          placeholder={t('name', { number: session.number })}
          value={draft.title}
          onChange={(event) => change({ title: event.target.value })}
          className="h-11 min-w-56 flex-1 font-display text-xl font-semibold text-heading md:text-xl"
        />
        <Button asChild variant="outline">
          <Link href={readHref as Route}>{tEditor('cancel')}</Link>
        </Button>
        <Button
          type="button"
          disabled={saving}
          onClick={() => finish(() => savePlaySessionAction(target, { content: latest.current, version: baseVersion }))}
        >
          {tEditor('save')}
        </Button>
      </div>
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {(conflict || session.version !== baseVersion) && (
        <ConflictBanner
          disabled={saving}
          onReload={() => {
            setDirty(false);
            window.location.reload();
          }}
          onKeepMine={() => finish(() => overwritePlaySessionAction(target, latest.current))}
        />
      )}
      <div className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{t('fields.playedOn')}</span>
          <Input
            type="date"
            value={draft.playedOn}
            onChange={(event) => change({ playedOn: event.target.value })}
            className="w-44"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{t('fields.inGameDay')}</span>
          <Input
            value={draft.inGameDay}
            onChange={(event) => change({ inGameDay: event.target.value })}
            className="w-32"
          />
        </label>
        {session.heroes.length > 0 && (
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-1 text-xs text-muted-foreground">{t('fields.heroes')}</legend>
            <div className="flex flex-wrap gap-1.5">
              {session.heroes.map((hero) => (
                <label
                  key={hero.id}
                  className="flex min-h-9 items-center gap-2 rounded-full border px-3 text-sm hover:border-primary has-[:checked]:border-buff-border has-[:checked]:bg-secondary has-[:checked]:text-secondary-foreground"
                >
                  <input
                    type="checkbox"
                    className="accent-primary"
                    checked={draft.heroIds.includes(hero.id)}
                    onChange={(event) => toggleHero(hero.id, event.target.checked)}
                  />
                  {hero.name}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>
      {session.canWriteRecap && (
        <section aria-label={t('recap')} className="rounded-xl border border-buff-border bg-card p-4 sm:px-6">
          <h2 className="mb-2 text-lg font-semibold">{t('recap')}</h2>
          <EditorToolbar
            editor={recapEditor}
            mode={recapMode}
            onModeChange={setRecapMode}
            canWriteSecrets={props.canWriteSecrets}
          />
          <div className="pt-3 [&_.cm-content]:min-h-24!">
            <MarkdownEditor
              handle={recapEditor}
              initialValue={session.recap}
              mode={recapMode}
              ariaLabel={t('recap')}
              {...links}
              onChange={(recap) => change({ recap })}
            />
          </div>
        </section>
      )}
      <section aria-label={t('report')} className="rounded-xl border bg-card p-4 sm:px-6">
        <h2 className="mb-2 text-lg font-semibold">{t('report')}</h2>
        <EditorToolbar
          editor={reportEditor}
          mode={mode}
          onModeChange={setMode}
          canWriteSecrets={props.canWriteSecrets}
        />
        <div className="pt-3">
          <MarkdownEditor
            handle={reportEditor}
            initialValue={session.report}
            mode={mode}
            ariaLabel={t('report')}
            {...links}
            onChange={(report) => change({ report })}
          />
        </div>
      </section>
      <LeaveDialog open={guard.leavingTo !== null} onStay={guard.stay} onLeave={guard.leave} />
    </div>
  );
}
