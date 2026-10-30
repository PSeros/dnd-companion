'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { COIN_LABELS } from '../../compendium/presenters/itemLabels';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { bookCoinsAction, type CoinFormState } from './actions';

/** „−12 GM“ zahlt, „30 SM“ nimmt ein; fehlt eine Münzart, lässt sich mit größeren Münzen wechseln. */
export function CoinBookingForm({ characterId }: { readonly characterId: string }) {
  const t = useTranslations('characters.inventory');
  const [state, formAction, pending] = useActionState<CoinFormState, FormData>(
    bookCoinsAction.bind(null, characterId),
    IDLE_FORM_STATE,
  );
  return (
    <div className="flex flex-col gap-1">
      <form action={formAction} className="flex items-center gap-1.5">
        <Input
          name="booking"
          aria-label={t('bookingLabel')}
          placeholder={t('bookingPlaceholder')}
          className="h-8 w-24 rounded-full px-3 text-sm"
          autoComplete="off"
        />
        <Button type="submit" size="sm" variant="outline" className="h-8 rounded-full" disabled={pending}>
          {t('book')}
        </Button>
      </form>
      {state.status === 'needsChange' && (
        <form action={formAction} className="flex flex-wrap items-center gap-2 text-sm" role="status">
          <span>{t('needsChange', { coin: COIN_LABELS[state.amount.coin] })}</span>
          <input type="hidden" name="exchangeCoin" value={state.amount.coin} />
          <input type="hidden" name="exchangeAmount" value={state.amount.amount} />
          <Button type="submit" size="sm" className="h-7 rounded-full" disabled={pending}>
            {t('exchange')}
          </Button>
        </form>
      )}
      {state.status === 'error' && (
        <p role="alert" className="text-xs text-destructive">
          {state.message}
        </p>
      )}
    </div>
  );
}
