import type { ContentPack, ContentSource } from '@dnd/domain';
import { useTranslations } from 'next-intl';

/** SRD-Texte stehen unter CC-BY-4.0 und brauchen den Quellenhinweis; Inhaltspakete und Homebrew nennen nur sich. */
export function SourceNote(props: { readonly source: ContentSource; readonly pack: ContentPack | null }) {
  const t = useTranslations('compendium');
  return <p className="text-xs text-muted-foreground">{sourceText(props, t)}</p>;
}

function sourceText(
  { source, pack }: { readonly source: ContentSource; readonly pack: ContentPack | null },
  t: ReturnType<typeof useTranslations<'compendium'>>,
): string {
  if (pack !== null) {
    return t('packSource', { name: pack.name });
  }
  if (source === 'homebrew') {
    return t('homebrewSource');
  }
  return source === 'srd51' || source === 'srd521' ? t('source', { source: t(`sources.${source}`) }) : '';
}
