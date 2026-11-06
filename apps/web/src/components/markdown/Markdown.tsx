import ReactMarkdown, { type Components, type Options } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

/** Rendert Regeltexte (Markdown inkl. Tabellen) im Stil der App. Kein rohes HTML – Inhalte stammen auch von Nutzern. */
export function Markdown({
  children,
  className,
  plugins = [],
  components,
}: {
  readonly children: string;
  readonly className?: string;
  /** Eigene Syntax wie Wikilinks */
  readonly plugins?: NonNullable<Options['remarkPlugins']>;
  readonly components?: Components;
}) {
  return (
    <div
      className={cn(
        'prose max-w-none prose-invert',
        'prose-p:leading-relaxed prose-p:text-foreground/90 prose-li:text-foreground/90',
        'prose-headings:font-display prose-headings:text-heading prose-strong:text-heading',
        'prose-a:text-primary prose-a:no-underline hover:prose-a:underline',
        'prose-table:my-4 prose-table:text-sm prose-th:border-b prose-th:border-border prose-th:text-heading',
        'prose-td:border-b prose-td:border-border/60 prose-tr:border-0 prose-thead:border-0',
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm, ...plugins]} {...(components === undefined ? {} : { components })}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
