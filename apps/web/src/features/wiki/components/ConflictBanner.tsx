'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

/** Jemand anderes hat gespeichert: Der Benutzer entscheidet; seine Fassung bleibt so lange im Editor stehen. */
export function ConflictBanner(props: {
  readonly disabled: boolean;
  readonly onReload: () => void;
  readonly onKeepMine: () => void;
}) {
  const t = useTranslations('wiki.conflict');
  return (
    <div role="alert" className="flex flex-wrap items-center gap-2 rounded-lg border border-destructive/50 p-3 text-sm">
      <span className="min-w-0 flex-1">{t('message')}</span>
      <Button type="button" size="sm" variant="outline" onClick={props.onReload}>
        {t('reload')}
      </Button>
      <Button type="button" size="sm" disabled={props.disabled} onClick={props.onKeepMine}>
        {t('keepMine')}
      </Button>
    </div>
  );
}
