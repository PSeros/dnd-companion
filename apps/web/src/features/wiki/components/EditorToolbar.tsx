'use client';

import type { WikiTemplate } from '@dnd/domain';
import { Bold, EyeOff, Heading, Italic, Link2, List, ListChecks } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { RefObject } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { insertSecretBlock, prefixLines, wrapSelection } from '../editor/editorCommands';
import type { EditorMode, MarkdownEditorHandle } from '../editor/MarkdownEditor';
import { cn } from '@/lib/utils';

export function EditorToolbar(props: {
  readonly editor: RefObject<MarkdownEditorHandle | null>;
  readonly mode: EditorMode;
  readonly onModeChange: (mode: EditorMode) => void;
  readonly canWriteSecrets: boolean;
  /** Nur wo Aufgaben sich auch abhaken lassen */
  readonly withTasks?: boolean;
  readonly templates?: readonly WikiTemplate[];
  readonly currentTemplateId?: string | null;
  readonly onInsertTemplate?: (template: WikiTemplate) => void;
}) {
  const t = useTranslations('wiki.editor');
  const withView = (command: (view: NonNullable<ReturnType<MarkdownEditorHandle['view']>>) => void) => () => {
    const view = props.editor.current?.view();
    if (view !== null && view !== undefined) {
      command(view);
    }
  };
  const current = props.templates?.find((template) => template.id === props.currentTemplateId);
  const tools = [
    { label: t('heading'), icon: Heading, run: withView((view) => prefixLines(view, '# ')) },
    { label: t('bold'), icon: Bold, run: withView((view) => wrapSelection(view, { before: '**', after: '**' })) },
    { label: t('italic'), icon: Italic, run: withView((view) => wrapSelection(view, { before: '*', after: '*' })) },
    { label: t('list'), icon: List, run: withView((view) => prefixLines(view, '- ')) },
    ...(props.withTasks === true
      ? [{ label: t('task'), icon: ListChecks, run: withView((view) => prefixLines(view, '- [ ] ')) }]
      : []),
    { label: t('wikilink'), icon: Link2, run: withView((view) => wrapSelection(view, { before: '[[', after: ']]' })) },
  ];
  return (
    <div className="flex flex-wrap items-center gap-1 border-b pb-2">
      {tools.map(({ label, icon: Icon, run }) => (
        <Button key={label} type="button" variant="ghost" size="icon" aria-label={label} title={label} onClick={run}>
          <Icon aria-hidden />
        </Button>
      ))}
      {props.canWriteSecrets && (
        <Button type="button" variant="secondary" size="sm" onClick={withView(insertSecretBlock)}>
          <EyeOff aria-hidden />
          {t('secretBlock')}
        </Button>
      )}
      {props.templates !== undefined && props.onInsertTemplate !== undefined && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost" size="sm">
              {current === undefined ? t('chooseTemplate') : t('currentTemplate', { name: current.name })}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {props.templates.map((template) => (
              <DropdownMenuItem
                key={template.id}
                disabled={template.id === props.currentTemplateId}
                onSelect={() => props.onInsertTemplate?.(template)}
              >
                {template.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <div role="group" aria-label={t('mode')} className="ml-auto flex rounded-lg border p-0.5">
        {(['view', 'source'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={props.mode === mode}
            onClick={() => props.onModeChange(mode)}
            className={cn(
              'min-h-8 rounded-md px-3 text-sm hover:text-secondary-foreground',
              props.mode === mode ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground',
            )}
          >
            {t(mode)}
          </button>
        ))}
      </div>
    </div>
  );
}
