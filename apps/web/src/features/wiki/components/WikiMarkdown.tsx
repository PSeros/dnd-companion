'use client';

import { EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ComponentProps, ReactNode } from 'react';
import type { Components } from 'react-markdown';
import { Markdown } from '@/components/markdown/Markdown';
import { remarkWiki, WIKI_LINK_ELEMENT, WIKI_SECRET_ELEMENT } from '../remarkWiki';
import type { WikiLinkTargets } from '../wikiLinkTargets';
import { WikiLink } from './WikiLink';

const PLUGINS = [remarkWiki];
/** Der Seitentitel bleibt die größte Überschrift, auch wenn der Text mit `#` gliedert. */
const READING_SIZES =
  'prose-h1:mt-6 prose-h1:mb-2 prose-h1:text-xl prose-h2:mt-5 prose-h2:mb-2 prose-h2:text-lg prose-h3:mt-4 prose-h3:mb-1 prose-h3:text-base [&>*:first-child]:mt-0';

/** Der gelesene Text: Markdown samt Tabellen, dazu Wikilinks und Geheimblöcke. */
export function WikiMarkdown(props: {
  readonly campaignId: string;
  readonly targets: WikiLinkTargets;
  readonly children: string;
  /** Eigene Syntax einzelner Bereiche, etwa abhakbare Aufgaben in Notizen */
  readonly plugins?: NonNullable<ComponentProps<typeof Markdown>['plugins']>;
  readonly components?: Components;
}) {
  const t = useTranslations('wiki.editor');
  const components = {
    [WIKI_LINK_ELEMENT]: ({ title, children }: { readonly title: string; readonly children: ReactNode }) => (
      <WikiLink campaignId={props.campaignId} targets={props.targets} title={title}>
        {children}
      </WikiLink>
    ),
    [WIKI_SECRET_ELEMENT]: ({ children }: { readonly children: ReactNode }) => (
      <section aria-label={t('secretLabel')} className="my-4 rounded-lg border border-buff-border bg-buff px-3 py-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-buff-foreground">
          <EyeOff aria-hidden className="size-3.5" />
          {t('secretLabel')}
        </span>
        <div className="[&>*:first-child]:mt-1 [&>*:last-child]:mb-0">{children}</div>
      </section>
    ),
  } as unknown as Components;
  return (
    <Markdown
      plugins={[...PLUGINS, ...(props.plugins ?? [])]}
      components={{ ...components, ...props.components }}
      className={READING_SIZES}
    >
      {props.children}
    </Markdown>
  );
}
