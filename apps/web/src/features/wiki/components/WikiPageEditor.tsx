'use client';

import type { WikiPageSummary, WikiPageView } from '@dnd/application';
import type { WikiTemplate } from '@dnd/domain';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { SaveOutcome } from '../../shared/saveOutcome';
import { overwriteWikiPageAction, saveWikiPageAction } from '../actions';
import { appendText } from '../editor/editorCommands';
import { type EditorMode, MarkdownEditor, type MarkdownEditorHandle } from '../editor/MarkdownEditor';
import { useUnsavedGuard } from '../useUnsavedGuard';
import { useWikiLinkLookup } from '../useWikiLinkLookup';
import { mergeTemplate, type WikiDraft } from '../wikiDraft';
import { wikiPageHref } from '../wikiParams';
import { ConflictBanner } from './ConflictBanner';
import { EditorToolbar } from './EditorToolbar';
import { LeaveDialog } from './LeaveDialog';
import { PropertiesPanel } from './PropertiesPanel';
import { WikiImageControls } from './WikiImageControls';

const NO_PARENT = '';

/**
 * Bearbeiten beginnt mit dem Knopf und endet mit Speichern oder Abbrechen. Ändert jemand anderes die Seite währenddessen,
 * meldet sie sich sofort, nicht erst beim Speichern; die eigene Fassung bleibt dabei stehen.
 */
export function WikiPageEditor(props: {
  readonly campaignId: string;
  readonly page: WikiPageView;
  readonly pages: readonly WikiPageSummary[];
  readonly templates: readonly WikiTemplate[];
  readonly canWriteSecrets: boolean;
  readonly knownLinks: readonly string[];
}) {
  const t = useTranslations('wiki');
  const router = useRouter();
  const target = { campaignId: props.campaignId, pageId: props.page.id };
  const readHref = wikiPageHref(props.campaignId, props.page.id);
  const editor = useRef<MarkdownEditorHandle>(null);
  const [baseVersion] = useState(props.page.version);
  const [mode, setMode] = useState<EditorMode>('view');
  const [draft, setDraft] = useState<WikiDraft>({
    title: props.page.title,
    type: props.page.type,
    parentId: props.page.parentId,
    templateId: props.page.templateId,
    properties: props.page.properties,
    body: props.page.body,
  });
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conflict, setConflict] = useState(false);
  const [saving, startSaving] = useTransition();
  const guard = useUnsavedGuard(dirty);
  const latestDraft = useRef(draft);

  const change = (update: Partial<WikiDraft>) => {
    latestDraft.current = { ...latestDraft.current, ...update };
    setDraft(latestDraft.current);
    setDirty(true);
  };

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
  const stale = conflict || props.page.version !== baseVersion;

  const insertTemplate = (template: WikiTemplate) => {
    const merged = mergeTemplate({ ...latestDraft.current, body: '' }, template);
    const view = editor.current?.view();
    if (view !== null && view !== undefined && merged.body !== '') {
      appendText(view, merged.body);
    }
    change({ templateId: merged.templateId, type: merged.type, properties: merged.properties });
  };

  const links = useWikiLinkLookup({
    campaignId: props.campaignId,
    pages: props.pages,
    knownLinks: props.knownLinks,
    excludePageId: props.page.id,
  });
  const parents = props.pages.filter((page) => page.id !== props.page.id);
  const types = [...new Set(props.pages.map((page) => page.type))];

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label={t('editor.title')}
          value={draft.title}
          onChange={(event) => change({ title: event.target.value })}
          className="h-11 min-w-56 flex-1 font-display text-xl font-semibold text-heading md:text-xl"
        />
        <Button asChild variant="outline">
          <Link href={readHref as Route}>{t('editor.cancel')}</Link>
        </Button>
        <Button
          type="button"
          disabled={saving}
          onClick={() =>
            finish(() => saveWikiPageAction(target, { content: latestDraft.current, version: baseVersion }))
          }
        >
          {t('editor.save')}
        </Button>
      </div>
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {stale && (
        <ConflictBanner
          disabled={saving}
          onReload={() => {
            setDirty(false);
            window.location.reload();
          }}
          onKeepMine={() => finish(() => overwriteWikiPageAction(target, latestDraft.current))}
        />
      )}
      <div className="flex flex-col items-start gap-4 xl:flex-row">
        <section className="w-full min-w-0 flex-1 rounded-xl border bg-card p-4 sm:px-6">
          <EditorToolbar
            editor={editor}
            mode={mode}
            onModeChange={setMode}
            canWriteSecrets={props.canWriteSecrets}
            templates={props.templates}
            currentTemplateId={draft.templateId}
            onInsertTemplate={insertTemplate}
          />
          <div className="pt-3">
            <MarkdownEditor
              handle={editor}
              initialValue={props.page.body}
              mode={mode}
              ariaLabel={t('editor.text')}
              {...links}
              onChange={(body) => change({ body })}
            />
          </div>
        </section>
        <aside className="flex w-full flex-col gap-4 rounded-xl border bg-card p-4 xl:w-64 xl:shrink-0">
          <WikiImageControls
            campaignId={props.campaignId}
            pageId={props.page.id}
            imageVersion={props.page.imageVersion}
            alt={draft.title}
          />
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs text-muted-foreground">{t('editor.type')}</span>
            <Input
              list="wiki-page-types"
              value={draft.type}
              onChange={(event) => change({ type: event.target.value })}
            />
            <datalist id="wiki-page-types">
              {types.map((type) => (
                <option key={type} value={type} />
              ))}
            </datalist>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs text-muted-foreground">{t('editor.parent')}</span>
            <select
              value={draft.parentId ?? NO_PARENT}
              onChange={(event) => change({ parentId: event.target.value === NO_PARENT ? null : event.target.value })}
              className="h-9 rounded-md border border-input bg-transparent px-2 text-sm"
            >
              <option value={NO_PARENT} className="bg-popover">
                {t('editor.noParent')}
              </option>
              {parents.map((page) => (
                <option key={page.id} value={page.id} className="bg-popover">
                  {page.title}
                </option>
              ))}
            </select>
          </label>
          <PropertiesPanel properties={draft.properties} onChange={(properties) => change({ properties })} />
        </aside>
      </div>
      <LeaveDialog open={guard.leavingTo !== null} onStay={guard.stay} onLeave={guard.leave} />
    </div>
  );
}
