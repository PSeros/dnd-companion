import type { ContentSource, Edition } from '@dnd/domain';
import { FlaskConical } from 'lucide-react';
import { useTranslations } from 'next-intl';

/**
 * Kennzeichnet Regelversion und Homebrew eines Eintrags. Die Regelversion erscheint nur, wo beide Fassungen
 * nebeneinander stehen (globales Kompendium) – im Abenteuer ist sie ohnehin festgelegt.
 */
export function EntryBadges(props: {
  readonly edition: Edition;
  readonly source: ContentSource;
  readonly showEdition: boolean;
}) {
  const t = useTranslations();
  if (!props.showEdition && props.source !== 'homebrew') {
    return null;
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 align-middle">
      {props.showEdition && (
        <span className="rounded border border-input px-1 font-sans text-[10px] leading-4 text-muted-foreground">
          {props.edition}
        </span>
      )}
      {props.source === 'homebrew' && (
        <span
          title={t('compendium.sources.homebrew')}
          className="inline-flex items-center gap-0.5 rounded border border-buff-border px-1 font-sans text-[10px] leading-4 text-buff-foreground"
        >
          <FlaskConical aria-hidden className="size-2.5" />
          {t('compendium.homebrewShort')}
        </span>
      )}
    </span>
  );
}
