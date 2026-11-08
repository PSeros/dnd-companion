'use client';

import { HeartCrack, HeartPlus, ShieldPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import type { FormState } from '../../shared/formState';
import { parseAmount } from './numberInput';

export const AMOUNT_KINDS = ['damage', 'heal', 'temporaryHitPoints'] as const;
export type AmountKind = (typeof AMOUNT_KINDS)[number];

const BUTTONS: Readonly<
  Record<AmountKind, { readonly icon: ReactNode; readonly label: string; readonly tone: string }>
> = {
  damage: {
    icon: <HeartCrack aria-hidden className="size-5" />,
    label: 'damage',
    tone: 'border-condition-border bg-condition text-condition-foreground hover:bg-condition/70',
  },
  heal: {
    icon: <HeartPlus aria-hidden className="size-5" />,
    label: 'heal',
    tone: 'border-hp-high/40 bg-hp-high/10 text-hp-high hover:bg-hp-high/20',
  },
  temporaryHitPoints: {
    icon: <ShieldPlus aria-hidden className="size-5" />,
    label: 'temporary',
    tone: 'border-buff-border bg-buff text-buff-foreground hover:bg-buff/70',
  },
};

/** Betrag eintippen, dann Schaden, Heilung oder temporäre TP – für Helden und Gefährten dieselben Knöpfe. */
export function AmountControls(props: {
  /** Eindeutig je Seite, damit das Label sein Feld findet */
  readonly inputId: string;
  readonly onApply: (kind: AmountKind, amount: number) => Promise<FormState>;
  readonly onApplied?: (kind: AmountKind, amount: number) => void;
  readonly className?: string;
}) {
  const t = useTranslations('characters.hitPoints');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const value = parseAmount(amount);
  const apply = (kind: AmountKind) =>
    startTransition(async () => {
      if (value === null) {
        return;
      }
      const state = await props.onApply(kind, value);
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        setAmount('');
        props.onApplied?.(kind, value);
      }
    });
  return (
    <>
      <form
        className={cn('flex gap-1.5', props.className)}
        onSubmit={(event) => {
          event.preventDefault();
          apply('damage');
        }}
      >
        <label htmlFor={props.inputId} className="sr-only">
          {t('amount')}
        </label>
        <input
          id={props.inputId}
          inputMode="numeric"
          autoComplete="off"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className="h-11 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 text-lg font-semibold text-heading tabular-nums focus-visible:border-primary focus-visible:outline-none"
        />
        {AMOUNT_KINDS.map((kind) => (
          <button
            key={kind}
            type="button"
            aria-label={t(BUTTONS[kind].label)}
            title={t(BUTTONS[kind].label)}
            disabled={value === null || pending}
            aria-busy={pending}
            onClick={() => apply(kind)}
            className={cn(
              'inline-flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border disabled:cursor-not-allowed disabled:opacity-50',
              BUTTONS[kind].tone,
            )}
          >
            {BUTTONS[kind].icon}
          </button>
        ))}
      </form>
      {error !== null && (
        <p role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </>
  );
}
