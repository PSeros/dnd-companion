'use client';

import { autocompletion, completionKeymap } from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { syntaxHighlighting } from '@codemirror/language';
import { Compartment, EditorState, type Extension } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { editorTheme, liveHighlight, sourceHighlight, sourceTheme } from './editorTheme';
import { livePreview, secretBlockHighlight, type WikilinkLookup } from './livePreview';
import { wikilinkCompletion, type WikilinkSuggestion } from './wikilinkCompletion';
import { wikilinkHover, type WikilinkPreview } from './wikilinkHover';

export type EditorMode = 'view' | 'source';

export interface MarkdownEditorHandle {
  readonly view: () => EditorView | null;
}

export interface MarkdownEditorProps {
  readonly initialValue: string;
  readonly mode: EditorMode;
  readonly ariaLabel: string;
  readonly secretLabel: string;
  readonly lookup: WikilinkLookup;
  readonly suggestions: readonly WikilinkSuggestion[];
  /** Regeln aus dem Kompendium, die zum Getippten passen */
  readonly searchRules: (query: string) => Promise<readonly WikilinkSuggestion[]>;
  readonly preview: (title: string) => Promise<WikilinkPreview | null>;
  readonly completionsLabel: string;
  readonly onChange: (value: string) => void;
  readonly handle?: Ref<MarkdownEditorHandle>;
}

/** Beide Modi schreiben in denselben Text: „Ansicht“ zeigt ihn formatiert, „Quelltext“ als Markdown. */
export function MarkdownEditor(props: MarkdownEditorProps) {
  const host = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const modeCompartment = useRef(new Compartment());
  const latest = useRef(props);
  useEffect(() => {
    latest.current = props;
  });

  useImperativeHandle(props.handle, () => ({ view: () => viewRef.current }), []);

  useEffect(() => {
    const view = new EditorView({
      parent: host.current as HTMLElement,
      state: EditorState.create({
        doc: props.initialValue,
        extensions: baseExtensions({
          latest,
          modeExtension: modeCompartment.current.of(modeExtensions(props.mode, latest)),
        }),
      }),
    });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Der Editor lebt so lange wie die Komponente; neuer Inhalt kommt über einen neuen `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: modeCompartment.current.reconfigure(modeExtensions(props.mode, latest)) });
  }, [props.mode]);

  return <div ref={host} data-testid="markdown-editor" className="min-w-0" />;
}

function baseExtensions(input: {
  readonly latest: { readonly current: MarkdownEditorProps };
  readonly modeExtension: Extension;
}): Extension {
  const { latest } = input;
  return [
    history(),
    keymap.of([...completionKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
    markdown({ base: markdownLanguage }),
    autocompletion({
      override: [
        wikilinkCompletion(
          () => latest.current.suggestions,
          (query) => latest.current.searchRules(query),
        ),
      ],
      icons: false,
    }),
    wikilinkHover((title) => latest.current.preview(title)),
    EditorState.phrases.of({ Completions: latest.current.completionsLabel }),
    EditorView.lineWrapping,
    EditorView.contentAttributes.of({ 'aria-label': latest.current.ariaLabel, spellcheck: 'true', lang: 'de' }),
    editorTheme,
    secretBlockHighlight(),
    input.modeExtension,
    EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        latest.current.onChange(update.state.doc.toString());
      }
    }),
  ];
}

function modeExtensions(mode: EditorMode, latest: { readonly current: MarkdownEditorProps }): Extension {
  if (mode === 'source') {
    return [sourceTheme, syntaxHighlighting(sourceHighlight)];
  }
  const lookup: WikilinkLookup = {
    exists: (target) => latest.current.lookup.exists(target),
  };
  return [livePreview(lookup, latest.current.secretLabel), syntaxHighlighting(liveHighlight)];
}
