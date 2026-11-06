import { HighlightStyle } from '@codemirror/language';
import { EditorView } from '@codemirror/view';
import { tags } from '@lezer/highlight';

/** Farben aus globals.css, damit der Editor dem Theme folgt. */
export const editorTheme = EditorView.theme(
  {
    '&': { backgroundColor: 'transparent', color: 'var(--foreground)', fontSize: '0.9375rem' },
    '&.cm-focused': { outline: 'none' },
    '.cm-scroller': { fontFamily: 'inherit', lineHeight: '1.65', overflow: 'visible' },
    '.cm-content': { caretColor: 'var(--primary)', padding: '0.25rem 0 3rem', minHeight: '24rem' },
    '.cm-line': { padding: '0' },
    '.cm-cursor': { borderLeftColor: 'var(--primary)' },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
      backgroundColor: 'color-mix(in srgb, var(--primary) 28%, transparent)',
    },
    '.cm-wikilink': {
      color: 'var(--primary)',
      borderBottom: '1px dotted var(--primary)',
    },
    '.cm-wikilink-missing': { color: 'var(--muted-foreground)', borderBottomColor: 'var(--muted-foreground)' },
    '.cm-wikilink-raw': { color: 'var(--primary)' },
    '.cm-secret-line': {
      backgroundColor: 'var(--buff)',
      borderLeft: '1px solid var(--buff-border)',
      borderRight: '1px solid var(--buff-border)',
      paddingLeft: '0.75rem',
      paddingRight: '0.75rem',
    },
    '.cm-secret-first': {
      borderTop: '1px solid var(--buff-border)',
      borderTopLeftRadius: '0.625rem',
      borderTopRightRadius: '0.625rem',
      paddingTop: '0.5rem',
    },
    '.cm-secret-last': {
      borderBottom: '1px solid var(--buff-border)',
      borderBottomLeftRadius: '0.625rem',
      borderBottomRightRadius: '0.625rem',
      paddingBottom: '0.5rem',
    },
    '.cm-secret-label': { color: 'var(--buff-foreground)', fontSize: '0.75rem', fontWeight: '600' },
    '.cm-quote-line': { borderLeft: '2px solid var(--border)', paddingLeft: '0.75rem' },
    '.cm-tooltip': {
      backgroundColor: 'var(--popover)',
      border: '1px solid var(--buff-border)',
      borderRadius: '0.625rem',
    },
    '.cm-wikilink-preview': { maxWidth: '20rem', padding: '0.75rem' },
    '.cm-wikilink-preview strong': { color: 'var(--heading)', display: 'block' },
    '.cm-wikilink-preview small': { color: 'var(--muted-foreground)', display: 'block', marginBottom: '0.25rem' },
    '.cm-wikilink-preview p': { color: 'var(--foreground)', fontSize: '0.875rem', lineHeight: '1.5', margin: '0' },
    '.cm-tooltip.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--font-sans)' },
    '.cm-tooltip-autocomplete ul li': { padding: '0.375rem 0.625rem', color: 'var(--foreground)' },
    '.cm-tooltip-autocomplete ul li[aria-selected]': {
      backgroundColor: 'var(--buff)',
      color: 'var(--buff-foreground)',
    },
    '.cm-completionDetail': { color: 'var(--muted-foreground)', marginLeft: '0.75rem', fontStyle: 'normal' },
    '.cm-completionMatchedText': { textDecoration: 'none', fontWeight: '600' },
  },
  { dark: true },
);

export const sourceTheme = EditorView.theme({
  '.cm-scroller': { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '0.8125rem' },
});

export const liveHighlight = HighlightStyle.define([
  {
    tag: tags.heading1,
    fontFamily: 'var(--font-display)',
    fontSize: '1.5rem',
    fontWeight: '600',
    color: 'var(--heading)',
  },
  {
    tag: tags.heading2,
    fontFamily: 'var(--font-display)',
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--heading)',
  },
  {
    tag: tags.heading3,
    fontFamily: 'var(--font-display)',
    fontSize: '1.0625rem',
    fontWeight: '600',
    color: 'var(--heading)',
  },
  { tag: [tags.heading4, tags.heading5, tags.heading6], fontWeight: '600', color: 'var(--heading)' },
  { tag: tags.strong, fontWeight: '700', color: 'var(--heading)' },
  { tag: tags.emphasis, fontStyle: 'italic' },
  { tag: tags.strikethrough, textDecoration: 'line-through' },
  { tag: tags.link, color: 'var(--primary)' },
  { tag: tags.url, color: 'var(--muted-foreground)' },
  {
    tag: tags.monospace,
    fontFamily: 'ui-monospace, monospace',
    fontSize: '0.875em',
    color: 'var(--secondary-foreground)',
  },
  { tag: tags.processingInstruction, color: 'var(--muted-foreground)' },
  { tag: tags.contentSeparator, color: 'var(--muted-foreground)' },
]);

export const sourceHighlight = HighlightStyle.define([
  { tag: tags.heading, fontWeight: '600', color: 'var(--heading)' },
  { tag: tags.strong, fontWeight: '700', color: 'var(--heading)' },
  { tag: tags.emphasis, fontStyle: 'italic' },
  { tag: tags.link, color: 'var(--primary)' },
  { tag: tags.url, color: 'var(--muted-foreground)' },
  { tag: tags.processingInstruction, color: 'var(--muted-foreground)' },
  { tag: tags.quote, color: 'var(--muted-foreground)' },
]);
