'use client';

import { type Coin, type CoinAmount, COINS } from '@dnd/domain';
import { Gift, Minus, Plus, UserRound } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { copyChoiceOf, type CopyFields, initialCopy } from '../../characters/inventory/copyFields';
import { CopyFieldsView } from '../../characters/inventory/CopyFieldsView';
import type { BaseOption, ScrollSpellOption } from '../../characters/inventory/itemOptions';
import { COIN_LABELS } from '../../compendium/presenters/itemLabels';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { type FormState, IDLE_FORM_STATE } from '../../shared/formState';
import { giveItemAction } from './actions';
import type { CampaignItemRow, HeroOption } from './campaignItemRows';

const SELECT = 'h-9 rounded-md border bg-background px-2 text-sm text-foreground';

interface GiveProps {
  readonly campaignId: string;
  readonly item: CampaignItemRow;
  readonly heroes: readonly HeroOption[];
  readonly bases: readonly BaseOption[];
  readonly scrollSpells: readonly ScrollSpellOption[];
}

/**
 * Held wählen, Anzahl, Sorte, Zauber der Schriftrolle und Startbestand, auf Wunsch einen Preis, den die SL jetzt
 * festlegt – dann direkt ins Inventar.
 */
export function GiveItemDialog(props: GiveProps) {
  const t = useTranslations('campaigns.items');
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm" aria-label={t('giveItem', { name: props.item.name })}>
          <Gift aria-hidden />
          {t('give')}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] flex-col gap-4 overflow-y-auto sm:max-w-lg">
        <div>
          <DialogDescription className="text-xs tracking-wider uppercase">{t('give')}</DialogDescription>
          <DialogTitle className="font-display text-xl">{props.item.name}</DialogTitle>
        </div>
        {props.heroes.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('noHeroes')}</p>
        ) : (
          <GiveItemForm {...props} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function GiveItemForm(props: GiveProps) {
  const t = useTranslations('campaigns.items');
  const { item } = props;
  const [heroId, setHeroId] = useState(props.heroes[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [base, setBase] = useState('');
  const [price, setPrice] = useState<CoinAmount | null>(null);
  const [copy, setCopy] = useState<CopyFields>(initialCopy(item.copy));
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [pending, startTransition] = useTransition();
  const hero = props.heroes.find((candidate) => candidate.id === heroId);
  const choice = copyChoiceOf(copy, { option: item.copy, spells: props.scrollSpells });
  const give = () =>
    startTransition(async () => {
      const gift = {
        characterId: heroId,
        itemId: item.id,
        itemName: item.name,
        heroName: hero?.name ?? '',
        baseItemId: base === '' ? null : base,
        ...(choice === null ? {} : { copy: choice }),
        quantity,
        price,
      };
      setState(await giveItemAction(props.campaignId, gift));
    });
  return (
    <>
      <HeroPicker heroes={props.heroes} value={heroId} onChange={setHeroId} />
      <div className="flex flex-wrap items-center gap-4">
        <QuantityField value={quantity} onChange={setQuantity} />
        {item.baseKind !== null && (
          <label className="flex items-center gap-2 text-sm">
            {t('base')}
            <select value={base} onChange={(event) => setBase(event.target.value)} className={SELECT}>
              <option value="">{t('baseNone')}</option>
              {props.bases
                .filter((candidate) => candidate.kind === item.baseKind)
                .map((candidate) => (
                  <option key={candidate.id} value={candidate.id}>
                    {candidate.name}
                  </option>
                ))}
            </select>
          </label>
        )}
      </div>
      <div className="flex flex-wrap items-end gap-3 empty:hidden">
        <CopyFieldsView option={item.copy} spells={props.scrollSpells} fields={copy} onChange={setCopy} />
      </div>
      <PriceField suggested={item.cost} onChange={setPrice} />
      <FormError state={state} />
      <div className="flex flex-wrap items-center gap-3">
        <FormSuccess state={state} />
        <Button
          type="button"
          onClick={give}
          disabled={pending || hero === undefined || (item.copy.spellScroll && choice?.scroll === undefined)}
          className="ml-auto"
        >
          {t('giveTo', { name: hero?.name ?? '' })}
        </Button>
      </div>
    </>
  );
}

function HeroPicker(props: {
  readonly heroes: readonly HeroOption[];
  readonly value: string;
  readonly onChange: (heroId: string) => void;
}) {
  const t = useTranslations('campaigns.items');
  return (
    <div
      role="radiogroup"
      aria-label={t('hero')}
      className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2"
    >
      {props.heroes.map((hero) => (
        <button
          key={hero.id}
          type="button"
          role="radio"
          aria-checked={hero.id === props.value}
          onClick={() => props.onChange(hero.id)}
          className={cn(
            'flex flex-col items-center gap-1.5 rounded-xl border p-2 text-sm',
            hero.id === props.value ? 'border-primary bg-secondary' : 'hover:border-primary/40',
          )}
        >
          <span className="relative flex aspect-[3/4] w-14 items-center justify-center overflow-hidden rounded-lg bg-muted">
            {hero.portrait === null ? (
              <UserRound aria-hidden className="size-6 text-muted-foreground" />
            ) : (
              <Image src={hero.portrait} alt="" fill unoptimized className="object-cover" />
            )}
          </span>
          <span className="font-medium text-heading">{hero.name}</span>
          <span className="text-xs text-muted-foreground">{hero.detail}</span>
        </button>
      ))}
    </div>
  );
}

function QuantityField(props: { readonly value: number; readonly onChange: (quantity: number) => void }) {
  const t = useTranslations('campaigns.items');
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      {t('quantity')}
      <span className="inline-flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={t('decrease')}
          disabled={props.value <= 1}
          onClick={() => props.onChange(props.value - 1)}
        >
          <Minus aria-hidden />
        </Button>
        <span className="min-w-8 text-center font-semibold tabular-nums">{props.value}</span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={t('increase')}
          onClick={() => props.onChange(props.value + 1)}
        >
          <Plus aria-hidden />
        </Button>
      </span>
    </span>
  );
}

/** Der Preis des Gegenstands ist nur ein Vorschlag – die SL legt beim Geben fest, was der Held zahlt. */
function PriceField(props: {
  readonly suggested: CoinAmount | null;
  readonly onChange: (price: CoinAmount | null) => void;
}) {
  const t = useTranslations('campaigns.items');
  const [charge, setCharge] = useState(false);
  const [amount, setAmount] = useState(String(props.suggested?.amount ?? 0));
  const [coin, setCoin] = useState<Coin>(props.suggested?.coin ?? 'gp');
  const update = (next: { readonly charge: boolean; readonly amount: string; readonly coin: Coin }) => {
    setCharge(next.charge);
    setAmount(next.amount);
    setCoin(next.coin);
    props.onChange(next.charge ? { coin: next.coin, amount: Math.max(0, Math.trunc(Number(next.amount) || 0)) } : null);
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="inline-flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={charge}
          onChange={(event) => update({ charge: event.target.checked, amount, coin })}
          className="size-4 accent-primary"
        />
        {t('charge')}
      </label>
      {charge && (
        <span className="inline-flex gap-1.5">
          <Input
            type="number"
            min={0}
            max={1_000_000}
            aria-label={t('chargeAmount')}
            value={amount}
            onChange={(event) => update({ charge, amount: event.target.value, coin })}
            className="h-9 w-24"
          />
          <select
            aria-label={t('chargeCoin')}
            value={coin}
            onChange={(event) => update({ charge, amount, coin: event.target.value as Coin })}
            className={SELECT}
          >
            {COINS.map((candidate) => (
              <option key={candidate} value={candidate}>
                {COIN_LABELS[candidate]}
              </option>
            ))}
          </select>
        </span>
      )}
    </div>
  );
}
