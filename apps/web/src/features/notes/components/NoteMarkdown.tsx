'use client';

import { taskLabel, type TaskChange } from '@dnd/domain';
import { createContext, use, useOptimistic, useTransition } from 'react';
import type { Components } from 'react-markdown';
import { WikiMarkdown } from '../../wiki/components/WikiMarkdown';
import type { WikiLinkTargets } from '../../wiki/wikiLinkTargets';
import { NOTE_TASK_ELEMENT, remarkNoteTasks } from '../remarkNoteTasks';

interface TaskContext {
  readonly lines: readonly string[];
  readonly onTask: (task: TaskChange) => Promise<void>;
}

const Tasks = createContext<TaskContext>({ lines: [], onTask: async () => undefined });

const PLUGINS = [remarkNoteTasks];
/** Fest statt je Darstellung: Sonst entstünde das Kästchen nach jedem Häkchen neu und verlöre den Fokus. */
const COMPONENTS = { [NOTE_TASK_ELEMENT]: TaskBox } as unknown as Components;

/** Der Text einer Notiz; anders als im Wiki lassen sich Aufgaben hier direkt abhaken. */
export function NoteMarkdown(props: {
  readonly campaignId: string;
  readonly targets: WikiLinkTargets;
  readonly body: string;
  readonly onTask: (task: TaskChange) => Promise<void>;
}) {
  return (
    <Tasks.Provider value={{ lines: props.body.split('\n'), onTask: props.onTask }}>
      <WikiMarkdown campaignId={props.campaignId} targets={props.targets} plugins={PLUGINS} components={COMPONENTS}>
        {props.body}
      </WikiMarkdown>
    </Tasks.Provider>
  );
}

function TaskBox(props: { readonly line: string; readonly done: string }) {
  const { lines, onTask } = use(Tasks);
  const line = Number(props.line);
  const text = lines[line - 1] ?? '';
  const [checked, setChecked] = useOptimistic(props.done === 'true');
  const [, startChange] = useTransition();
  return (
    <label className="absolute top-0.5 -left-1 flex cursor-pointer rounded p-1 hover:bg-accent">
      <input
        type="checkbox"
        aria-label={taskLabel(text)}
        className="size-4 cursor-pointer accent-primary"
        checked={checked}
        onChange={(event) => {
          const next = event.target.checked;
          startChange(async () => {
            setChecked(next);
            await onTask({ line, text, checked: next });
          });
        }}
      />
    </label>
  );
}
