'use client';

import { type ChargeGainOffer, chargeGainOffers, type InventoryEntry, type Item, NO_COINS } from '@dnd/domain';
import { Gem, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { changeInventoryAction } from '../inventory/actions';

/** Ein Gegenstand, der aus erlittenem Schaden Ladungen sammeln kann (Seelenamulett) */
export interface ChargeGainer {
  readonly entry: InventoryEntry;
  readonly item: Item;
}

/**
 * Nach dem Schaden: je Gegenstand ein Angebot, einen Teil davon als Ladungen zu sammeln. Gesammelt wird nur auf Klick,
 * weil es am Tisch die Reaktion kostet.
 */
export function ChargeGainOffers(props: {
  readonly characterId: string;
  readonly gainers: readonly ChargeGainer[];
  readonly damage: number;
  readonly onClose: () => void;
}) {
  const [handled, setHandled] = useState<readonly string[]>([]);
  const items = new Map(props.gainers.map(({ entry, item }) => [entry.id, item]));
  const offers = chargeGainOffers(
    { entries: props.gainers.map(({ entry }) => entry), coins: NO_COINS },
    props.damage,
    (entry) => items.get(entry.id) ?? null,
  ).filter(({ entryId }) => !handled.includes(entryId));
  if (offers.length === 0) {
    return null;
  }
  const done = (entryId: string) => (offers.length <= 1 ? props.onClose() : setHandled([...handled, entryId]));
  return (
    <div className="space-y-2">
      {offers.map((offer) => (
        <OfferRow
          key={offer.entryId}
          characterId={props.characterId}
          offer={offer}
          onDone={() => done(offer.entryId)}
        />
      ))}
    </div>
  );
}

function OfferRow(props: {
  readonly characterId: string;
  readonly offer: ChargeGainOffer;
  readonly onDone: () => void;
}) {
  const t = useTranslations('characters.hitPoints');
  const tInventory = useTranslations('characters.inventory');
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const { offer } = props;
  const gather = () =>
    startTransition(async () => {
      const state = await changeInventoryAction(props.characterId, {
        kind: 'useCharges',
        entryId: offer.entryId,
        delta: -offer.amount,
      });
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        props.onDone();
      }
    });
  return (
    <section
      aria-label={offer.name}
      className="flex items-center gap-3 rounded-xl border border-buff-border bg-buff p-3 text-sm"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary">
        <Gem aria-hidden className="size-4.5 text-buff-foreground" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-heading">
          {offer.name} <span className="font-normal text-buff-foreground">+{offer.amount}</span>
        </span>
        <span className="block text-xs text-muted-foreground">
          {t('gainReaction', {
            share: tInventory('share', { divisor: offer.divisor }),
            damage: offer.damage,
          })}
        </span>
        {error !== null && (
          <span role="alert" className="block text-xs text-destructive">
            {error}
          </span>
        )}
      </span>
      <button
        type="button"
        disabled={pending}
        onClick={gather}
        className="min-h-10 rounded-[10px] bg-primary px-3.5 font-semibold text-primary-foreground hover:bg-buff-foreground disabled:opacity-50"
      >
        {t('gather')}
      </button>
      <button
        type="button"
        aria-label={t('gatherSkip', { name: offer.name })}
        title={t('gatherSkip', { name: offer.name })}
        onClick={props.onDone}
        className="inline-flex size-10 items-center justify-center rounded-[10px] text-muted-foreground hover:bg-accent"
      >
        <X aria-hidden className="size-4.5" />
      </button>
    </section>
  );
}
