import type { EditorView } from '@codemirror/view';

/** `**markiert**`; ohne Auswahl steht der Cursor danach zwischen den Zeichen. */
export function wrapSelection(view: EditorView, wrap: { readonly before: string; readonly after: string }): void {
  const { from, to } = view.state.selection.main;
  const text = view.state.sliceDoc(from, to);
  view.dispatch({
    changes: { from, to, insert: `${wrap.before}${text}${wrap.after}` },
    selection: {
      anchor: from + wrap.before.length,
      head: from + wrap.before.length + text.length,
    },
  });
  view.focus();
}

/** Setzt jeder markierten Zeile ein Präfix voran, etwa `# ` oder `- `. */
export function prefixLines(view: EditorView, prefix: string): void {
  const { from, to } = view.state.selection.main;
  const first = view.state.doc.lineAt(from).number;
  const last = view.state.doc.lineAt(to).number;
  const changes = [];
  for (let number = first; number <= last; number += 1) {
    changes.push({ from: view.state.doc.line(number).from, insert: prefix });
  }
  view.dispatch({ changes });
  view.focus();
}

export function insertSecretBlock(view: EditorView): void {
  const { from, to } = view.state.selection.main;
  const line = view.state.doc.lineAt(from);
  const selected = view.state.sliceDoc(from, to);
  const quoted =
    selected === ''
      ? '> '
      : selected
          .split('\n')
          .map((text) => `> ${text}`)
          .join('\n');
  const before = line.from === from ? '' : '\n\n';
  const insert = `${before}> [!sl]\n${quoted}\n`;
  view.dispatch({
    changes: { from, to, insert },
    selection: { anchor: from + before.length + '> [!sl]\n'.length + quoted.length },
  });
  view.focus();
}

export function appendText(view: EditorView, text: string): void {
  const end = view.state.doc.length;
  const separator = end === 0 ? '' : '\n\n';
  view.dispatch({ changes: { from: end, insert: `${separator}${text}` } });
}
