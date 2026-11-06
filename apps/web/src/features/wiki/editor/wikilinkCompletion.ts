import type { Completion, CompletionContext, CompletionResult, CompletionSource } from '@codemirror/autocomplete';
import type { EditorView } from '@codemirror/view';

export interface WikilinkSuggestion {
  readonly title: string;
  readonly detail: string;
}

const MIN_RULE_QUERY = 2;
const TYPED_TARGET = /\[\[([^[\]\n|#]*)$/;

/** Nach `[[` schlägt der Editor sichtbare Seiten vor; was der Server nicht geliefert hat, taucht nicht auf. */
export function wikilinkCompletion(
  suggestions: () => readonly WikilinkSuggestion[],
  searchRules: (query: string) => Promise<readonly WikilinkSuggestion[]>,
): CompletionSource {
  return async (context: CompletionContext): Promise<CompletionResult | null> => {
    const line = context.state.doc.lineAt(context.pos);
    const match = TYPED_TARGET.exec(line.text.slice(0, context.pos - line.from));
    if (match === null) {
      return null;
    }
    const typed = match[1] ?? '';
    const rules = typed.length < MIN_RULE_QUERY ? [] : await searchRules(typed);
    return {
      from: context.pos - typed.length,
      options: [...suggestions(), ...rules].map(toCompletion),
    };
  };
}

function toCompletion(suggestion: WikilinkSuggestion): Completion {
  return { label: suggestion.title, detail: suggestion.detail, apply: applyLink };
}

/** Schließt den Link; stehen die Klammern schon da, werden sie nicht verdoppelt. */
function applyLink(...[view, completion, from, to]: readonly [EditorView, Completion, number, number]): void {
  const closed = view.state.sliceDoc(to, to + 2) === ']]';
  const insert = `${completion.label}]]`;
  view.dispatch({
    changes: { from, to: closed ? to + 2 : to, insert },
    selection: { anchor: from + insert.length },
  });
}
