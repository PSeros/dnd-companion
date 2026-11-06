'use client';

import { Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import type { FormState } from '../../shared/formState';

/** Löschen in zwei Schritten, damit ein verirrter Klick nichts löscht – ohne Browser-Dialog. */
export function DeleteWikiButton(props: {
  readonly label: string;
  readonly action: () => Promise<FormState>;
  /** Für kleine Karten: nur das Symbol, der Name steht als Beschriftung dahinter */
  readonly iconOnly?: boolean;
}) {
  const t = useTranslations('wiki.delete');
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  if (!confirming) {
    return (
      <Button
        type="button"
        variant="ghost"
        size={props.iconOnly === true ? 'icon' : 'sm'}
        aria-label={props.label}
        className="text-destructive"
        onClick={() => setConfirming(true)}
      >
        <Trash2 aria-hidden />
        {props.iconOnly !== true && props.label}
      </Button>
    );
  }
  const remove = () =>
    startTransition(async () => {
      const state = await props.action();
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <span data-confirming className="inline-flex flex-wrap items-center gap-2">
      <Button type="button" variant="destructive" size="sm" disabled={pending} onClick={remove}>
        {t('confirm')}
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        {t('cancel')}
      </Button>
      {error !== null && (
        <span role="alert" className="text-sm text-destructive">
          {error}
        </span>
      )}
    </span>
  );
}
