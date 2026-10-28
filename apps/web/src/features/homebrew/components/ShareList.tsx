'use client';

import { Check, Share2, Undo2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { shareHomebrewAction, unshareHomebrewAction } from '../actions';
import type { ShareOption } from '../presenters';

/** Freigabe pro eigenem Abenteuer; Abenteuer anderer Regelversion sind sichtbar, aber nicht wählbar. */
export function ShareList({
  entryId,
  options,
}: {
  readonly entryId: string;
  readonly options: readonly ShareOption[];
}) {
  const t = useTranslations('homebrew.share');
  if (options.length === 0) {
    return <p className="text-sm text-muted-foreground">{t('noCampaigns')}</p>;
  }
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {options.map((option) => (
        <ShareRow key={option.campaignId} entryId={entryId} option={option} />
      ))}
    </ul>
  );
}

function ShareRow({ entryId, option }: { readonly entryId: string; readonly option: ShareOption }) {
  const t = useTranslations();
  const target = { id: entryId, campaignId: option.campaignId };
  const action = (option.shared ? unshareHomebrewAction : shareHomebrewAction).bind(null, target);
  const [state, formAction, pending] = useActionState(action, IDLE_FORM_STATE);
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      <div>
        <p className="flex items-center gap-2 font-medium text-heading">
          {option.shared && <Check aria-hidden className="size-4 text-hp-high" />}
          {option.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {t(`editions.${option.edition}`)}
          {!option.compatible && ` · ${t('homebrew.share.incompatible')}`}
        </p>
      </div>
      <form action={formAction}>
        <Button
          type="submit"
          size="sm"
          variant={option.shared ? 'ghost' : 'secondary'}
          disabled={pending || (!option.shared && !option.compatible)}
          aria-label={t(option.shared ? 'homebrew.share.unshareIn' : 'homebrew.share.shareIn', { name: option.name })}
        >
          {option.shared ? <Undo2 aria-hidden /> : <Share2 aria-hidden />}
          {t(option.shared ? 'homebrew.share.unshare' : 'homebrew.share.share')}
        </Button>
      </form>
      <FormError state={state} />
    </li>
  );
}
