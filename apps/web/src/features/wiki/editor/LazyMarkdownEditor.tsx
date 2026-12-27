'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import type { MarkdownEditorProps } from './MarkdownEditor';

/**
 * Der Editor für Seiten, auf denen meist nur gelesen wird: CodeMirror (rund 190 KB) kommt erst, wenn jemand schreibt.
 * Seiten, die nur zum Schreiben da sind, nehmen `MarkdownEditor` direkt.
 */
export const LazyMarkdownEditor = dynamic(() => import('./MarkdownEditor').then(withEditor, reloadPage), {
  ssr: false,
  loading: () => <Skeleton className="h-40 rounded-xl" />,
});

function withEditor(module: { readonly MarkdownEditor: ComponentType<MarkdownEditorProps> }) {
  return module.MarkdownEditor;
}

/** Nach einem Deploy fehlt einem alten Tab die Datei; geschrieben ist hier noch nichts, also geht nichts verloren. */
function reloadPage(): Promise<never> {
  window.location.reload();
  return new Promise(() => undefined);
}
