/** Nur was das Plugin vom Markdown-Baum braucht */
interface MarkdownNode {
  type: string;
  checked?: boolean | null;
  position?: { readonly start: { readonly line: number } };
  children?: MarkdownNode[];
  data?: { readonly hName?: string; readonly hProperties?: Readonly<Record<string, string>> };
}

export const NOTE_TASK_ELEMENT = 'note-task';
export const NOTE_TASK_ITEM_CLASS = 'note-task-item';

/** Macht aus `- [ ]` ein eigenes Element, das seine Zeile im Text kennt; so lässt es sich direkt abhaken. */
export function remarkNoteTasks() {
  return (tree: MarkdownNode): void => visit(tree);
}

function visit(node: MarkdownNode): void {
  if (node.type === 'listItem') {
    markTask(node);
  }
  node.children?.forEach(visit);
}

function markTask(item: MarkdownNode): void {
  const paragraph = item.children?.[0];
  if (typeof item.checked !== 'boolean' || paragraph?.type !== 'paragraph' || item.position === undefined) {
    return;
  }
  const properties = { line: String(item.position.start.line), done: String(item.checked) };
  paragraph.children = [
    { type: 'noteTask', data: { hName: NOTE_TASK_ELEMENT, hProperties: properties } },
    ...(paragraph.children ?? []),
  ];
  item.checked = null;
  item.data = { hProperties: { className: NOTE_TASK_ITEM_CLASS } };
}
