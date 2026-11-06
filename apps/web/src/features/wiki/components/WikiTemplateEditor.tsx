'use client';

import type { WikiTemplate } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { type FormState, IDLE_FORM_STATE } from '../../shared/formState';
import { deleteWikiTemplateAction, saveWikiTemplateAction } from '../actions';
import { type EditorMode, MarkdownEditor, type MarkdownEditorHandle } from '../editor/MarkdownEditor';
import { templateFieldRenames, templateFieldRows } from '../wikiDraft';
import { DeleteWikiButton } from './DeleteWikiButton';
import { EditorToolbar } from './EditorToolbar';
import { TemplateFieldsPanel } from './TemplateFieldsPanel';

const NO_LINKS = { exists: () => true };
const noRules = () => Promise.resolve([]);
const noPreview = () => Promise.resolve(null);

/** Derselbe Editor wie für Seiten. Links in Vorlagen zeigen ins Leere, bis eine Seite daraus entsteht. */
export function WikiTemplateEditor(props: {
  readonly campaignId: string;
  readonly template: WikiTemplate;
  readonly canWriteSecrets: boolean;
}) {
  const t = useTranslations('wiki');
  const target = { campaignId: props.campaignId, templateId: props.template.id };
  const editor = useRef<MarkdownEditorHandle>(null);
  const version = useRef(props.template.version);
  const [mode, setMode] = useState<EditorMode>('source');
  const [name, setName] = useState(props.template.name);
  const [pageType, setPageType] = useState(props.template.pageType);
  const [fields, setFields] = useState(templateFieldRows(props.template.properties));
  const [body, setBody] = useState(props.template.body);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [pending, startTransition] = useTransition();
  const save = () =>
    startTransition(async () => {
      const properties = fields.map(({ key, value }) => ({ key, value }));
      const result = await saveWikiTemplateAction(target, {
        content: { name, pageType, properties, body },
        version: version.current,
        renames: templateFieldRenames(fields),
      });
      if (result.status !== 'error') {
        version.current += 1;
        setFields(templateFieldRows(properties.filter((property) => property.key.trim() !== '')));
      }
      setState(result.status === 'error' ? result : { status: 'success', message: t('templateEditor.saved') });
    });
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex min-w-56 flex-1 flex-col gap-1">
          <span className="text-xs text-muted-foreground">{t('templateEditor.name')}</span>
          <Input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="flex min-w-48 flex-col gap-1">
          <span className="text-xs text-muted-foreground">{t('templateEditor.pageType')}</span>
          <Input value={pageType} onChange={(event) => setPageType(event.target.value)} />
        </label>
        <Button type="button" onClick={save} disabled={pending}>
          {t('templateEditor.save')}
        </Button>
        <FormSuccess state={state} />
        <FormError state={state} />
      </div>
      <div className="flex flex-col items-start gap-4 xl:flex-row">
        <section className="w-full min-w-0 flex-1 rounded-xl border bg-card p-4 sm:px-6">
          <EditorToolbar editor={editor} mode={mode} onModeChange={setMode} canWriteSecrets={props.canWriteSecrets} />
          <div className="pt-3">
            <MarkdownEditor
              handle={editor}
              initialValue={props.template.body}
              mode={mode}
              ariaLabel={t('editor.text')}
              secretLabel={t('editor.secretLabel')}
              lookup={NO_LINKS}
              suggestions={[]}
              searchRules={noRules}
              preview={noPreview}
              completionsLabel={t('editor.suggestions')}
              onChange={setBody}
            />
          </div>
        </section>
        <aside className="flex w-full flex-col gap-4 rounded-xl border bg-card p-4 xl:w-72 xl:shrink-0">
          <TemplateFieldsPanel fields={fields} onChange={setFields} />
          <div className="border-t pt-3">
            <DeleteWikiButton label={t('templateEditor.delete')} action={() => deleteWikiTemplateAction(target)} />
          </div>
        </aside>
      </div>
    </div>
  );
}
