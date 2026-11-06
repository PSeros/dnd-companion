import { syntaxTree } from '@codemirror/language';
import type { EditorState, Range } from '@codemirror/state';
import {
  Decoration,
  type DecorationSet,
  type EditorView,
  ViewPlugin,
  type ViewUpdate,
  WidgetType,
} from '@codemirror/view';
import {
  secretBlockLines,
  secretBlockMarkerLength,
  wikilinkLabel,
  type WikilinkRange,
  wikilinkRanges,
} from '@dnd/domain';

export interface WikilinkLookup {
  /** Gibt es eine sichtbare Seite mit diesem Titel? */
  readonly exists: (target: string) => boolean;
}

/** Diese Markierungen verschwinden, solange der Cursor nicht in ihrer Zeile steht. */
const HIDDEN_MARKS: ReadonlySet<string> = new Set([
  'HeaderMark',
  'EmphasisMark',
  'CodeMark',
  'LinkMark',
  'URL',
  'QuoteMark',
]);
const CODE_NODES: ReadonlySet<string> = new Set(['InlineCode', 'FencedCode', 'CodeBlock']);
const HIDE = Decoration.replace({});

class SecretLabel extends WidgetType {
  constructor(private readonly text: string) {
    super();
  }

  override eq(other: SecretLabel): boolean {
    return other.text === this.text;
  }

  override toDOM(): HTMLElement {
    const label = document.createElement('span');
    label.className = 'cm-secret-label';
    label.textContent = this.text;
    return label;
  }
}

/** Geheimblöcke sind in beiden Modi gefärbt: Der Unterschied zwischen geheim und öffentlich darf nie übersehen werden. */
export function secretBlockHighlight() {
  return viewPluginFor((view) => secretLineDecorations(view.state));
}

/** Zeigt den Text formatiert, bleibt aber voll schreibbar: In der Zeile mit dem Cursor erscheint das Markdown wieder. */
export function livePreview(lookup: WikilinkLookup, secretLabel: string) {
  return viewPluginFor((view) => liveDecorations(view, { lookup, secretLabel }));
}

function viewPluginFor(build: (view: EditorView) => DecorationSet) {
  return ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;

      constructor(view: EditorView) {
        this.decorations = build(view);
      }

      update(update: ViewUpdate) {
        if (update.docChanged || update.viewportChanged || update.selectionSet || update.focusChanged) {
          this.decorations = build(update.view);
        } else if (syntaxTree(update.startState) !== syntaxTree(update.state)) {
          this.decorations = build(update.view);
        }
      }
    },
    { decorations: (plugin) => plugin.decorations },
  );
}

function secretLineDecorations(state: EditorState): DecorationSet {
  const decorations: Range<Decoration>[] = [];
  for (const { first, last } of secretBlockLines(state.doc.toString())) {
    for (let number = first; number <= last; number += 1) {
      const line = state.doc.line(number + 1);
      const classes = ['cm-secret-line', number === first && 'cm-secret-first', number === last && 'cm-secret-last'];
      decorations.push(Decoration.line({ class: classes.filter(Boolean).join(' ') }).range(line.from));
    }
  }
  return Decoration.set(decorations, true);
}

function liveDecorations(
  view: EditorView,
  options: { readonly lookup: WikilinkLookup; readonly secretLabel: string },
): DecorationSet {
  const active = activeLines(view);
  const decorations: Range<Decoration>[] = [
    ...secretHeaderDecorations(view.state, { active, label: options.secretLabel }),
  ];
  for (const { from, to } of view.visibleRanges) {
    decorations.push(...markDecorations(view.state, { from, to, active }));
    decorations.push(...linkDecorations(view.state, { from, to, active, lookup: options.lookup }));
  }
  return Decoration.set(withoutOverlaps(decorations), true);
}

/** Ohne Fokus gibt es keine aktive Zeile: So zeigt eine frisch geöffnete Seite überall den fertigen Text. */
function activeLines(view: EditorView): ReadonlySet<number> {
  const lines = new Set<number>();
  if (!view.hasFocus) {
    return lines;
  }
  for (const range of view.state.selection.ranges) {
    const last = view.state.doc.lineAt(range.to).number;
    for (let number = view.state.doc.lineAt(range.from).number; number <= last; number += 1) {
      lines.add(number);
    }
  }
  return lines;
}

function markDecorations(
  state: EditorState,
  scope: { readonly from: number; readonly to: number; readonly active: ReadonlySet<number> },
): readonly Range<Decoration>[] {
  const decorations: Range<Decoration>[] = [];
  syntaxTree(state).iterate({
    from: scope.from,
    to: scope.to,
    enter(node) {
      if (node.name === 'Blockquote') {
        pushQuoteLines(state, { from: node.from, to: node.to, decorations });
      }
      if (!HIDDEN_MARKS.has(node.name) || scope.active.has(state.doc.lineAt(node.from).number)) {
        return;
      }
      if (isBareUrl(node.name, node.node.parent?.name)) {
        return;
      }
      const end = node.name === 'HeaderMark' || node.name === 'QuoteMark' ? withTrailingSpace(state, node.to) : node.to;
      decorations.push(HIDE.range(node.from, end));
    },
  });
  return decorations;
}

function isBareUrl(name: string, parent: string | undefined): boolean {
  return name === 'URL' && parent !== 'Link';
}

function withTrailingSpace(state: EditorState, position: number): number {
  return state.doc.sliceString(position, position + 1) === ' ' ? position + 1 : position;
}

function pushQuoteLines(
  state: EditorState,
  input: { readonly from: number; readonly to: number; readonly decorations: Range<Decoration>[] },
): void {
  const last = state.doc.lineAt(input.to).number;
  for (let number = state.doc.lineAt(input.from).number; number <= last; number += 1) {
    input.decorations.push(Decoration.line({ class: 'cm-quote-line' }).range(state.doc.line(number).from));
  }
}

function linkDecorations(
  state: EditorState,
  scope: {
    readonly from: number;
    readonly to: number;
    readonly active: ReadonlySet<number>;
    readonly lookup: WikilinkLookup;
  },
): readonly Range<Decoration>[] {
  const decorations: Range<Decoration>[] = [];
  const firstLine = state.doc.lineAt(scope.from).number;
  const lastLine = state.doc.lineAt(scope.to).number;
  for (let number = firstLine; number <= lastLine; number += 1) {
    const line = state.doc.line(number);
    for (const range of wikilinkRanges(line.text)) {
      const shifted = { ...range, from: line.from + range.from, to: line.from + range.to };
      if (!isInCode(state, shifted.from)) {
        decorations.push(...oneLink(shifted, { raw: scope.active.has(number), lookup: scope.lookup }));
      }
    }
  }
  return decorations;
}

function isInCode(state: EditorState, position: number): boolean {
  for (let node = syntaxTree(state).resolveInner(position, 1); node.parent !== null; node = node.parent) {
    if (CODE_NODES.has(node.name)) {
      return true;
    }
  }
  return false;
}

function oneLink(
  range: WikilinkRange,
  options: { readonly raw: boolean; readonly lookup: WikilinkLookup },
): readonly Range<Decoration>[] {
  if (options.raw) {
    return [Decoration.mark({ class: 'cm-wikilink-raw' }).range(range.from, range.to)];
  }
  const missing = !options.lookup.exists(range.link.target);
  const widget = new WikilinkWidget({ label: wikilinkLabel(range.link), target: range.link.target, missing });
  return [Decoration.replace({ widget }).range(range.from, range.to)];
}

class WikilinkWidget extends WidgetType {
  constructor(private readonly link: { readonly label: string; readonly target: string; readonly missing: boolean }) {
    super();
  }

  override eq(other: WikilinkWidget): boolean {
    return (
      other.link.label === this.link.label &&
      other.link.target === this.link.target &&
      other.link.missing === this.link.missing
    );
  }

  override toDOM(): HTMLElement {
    const element = document.createElement('span');
    element.className = this.link.missing ? 'cm-wikilink cm-wikilink-missing' : 'cm-wikilink';
    element.dataset['wikilink'] = this.link.target;
    element.textContent = this.link.label;
    return element;
  }
}

function secretHeaderDecorations(
  state: EditorState,
  options: { readonly active: ReadonlySet<number>; readonly label: string },
): readonly Range<Decoration>[] {
  return secretBlockLines(state.doc.toString()).flatMap(({ first }) => {
    const line = state.doc.line(first + 1);
    const marker = secretBlockMarkerLength(line.text);
    if (marker === 0 || options.active.has(line.number)) {
      return [];
    }
    const widget = new SecretLabel(options.label);
    return [Decoration.replace({ widget }).range(line.from, line.from + marker)];
  });
}

/** Ersetzungen dürfen sich nicht überlappen; bei verschachtelten Markierungen gewinnt die äußere. */
function withoutOverlaps(decorations: readonly Range<Decoration>[]): readonly Range<Decoration>[] {
  const sorted = [...decorations].sort((a, b) => a.from - b.from || b.to - a.to);
  const kept: Range<Decoration>[] = [];
  let replacedUntil = -1;
  for (const decoration of sorted) {
    const isLine = decoration.from === decoration.to;
    if (isLine) {
      kept.push(decoration);
    } else if (decoration.from >= replacedUntil) {
      kept.push(decoration);
      replacedUntil = decoration.to;
    }
  }
  return kept;
}
