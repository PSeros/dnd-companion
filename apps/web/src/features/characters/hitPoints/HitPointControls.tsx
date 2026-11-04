'use client';

import type { StateChange } from '@dnd/application';
import { type Edition, rulesetFor } from '@dnd/domain';
import { HeartCrack, HeartPlus, ShieldPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from '../sheet/SheetAccess';
import { ConcentrationCheck } from './ConcentrationCheck';
import { parseAmount } from './numberInput';

const KINDS = ['damage', 'heal', 'temporaryHitPoints'] as const;
type AmountKind = (typeof KINDS)[number];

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

/**
 * Betrag eintippen, dann Schaden, Heilung oder temporäre TP. Läuft danach noch Konzentration, fragt die Karte den
 * Rettungswurf ab – erst nach dem Neuladen, weil Schaden bis 0 TP die Konzentration schon beendet.
 */
export function HitPointControls(props: {
  readonly characterId: string;
  readonly edition: Edition;
  readonly concentratingOn: string | null;
}) {
  const t = useTranslations('characters.hitPoints');
  const editable = useSheetEditable();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [checkDc, setCheckDc] = useState<number | null>(null);
  const [pending, startTransition] = useTransition();
  if (checkDc !== null && props.concentratingOn === null) {
    setCheckDc(null);
  }
  if (!editable) {
    return null;
  }
  const value = parseAmount(amount);
  const apply = (kind: AmountKind) =>
    startTransition(async () => {
      if (value === null) {
        return;
      }
      const change: StateChange = { kind, amount: value };
      const state = await changeStateAction(props.characterId, change);
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        setAmount('');
        setCheckDc(kind === 'damage' ? rulesetFor(props.edition).concentrationSaveDc(value) : null);
      }
    });
  return (
    <>
      <form
        className="mt-3 flex gap-1.5"
        onSubmit={(event) => {
          event.preventDefault();
          apply('damage');
        }}
      >
        <label htmlFor="hit-point-amount" className="sr-only">
          {t('amount')}
        </label>
        <input
          id="hit-point-amount"
          inputMode="numeric"
          autoComplete="off"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className="h-11 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 text-lg font-semibold text-heading tabular-nums focus-visible:border-primary focus-visible:outline-none"
        />
        {KINDS.map((kind) => (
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
      {checkDc !== null && props.concentratingOn !== null && (
        <ConcentrationCheck
          characterId={props.characterId}
          spell={props.concentratingOn}
          dc={checkDc}
          onClose={() => setCheckDc(null)}
        />
      )}
    </>
  );
}
