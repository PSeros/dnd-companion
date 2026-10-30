'use client';

import type { InventoryEntryId } from '@dnd/domain';
import { Minus, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useOptimistic, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import type { FormState } from '../../shared/formState';
import { changeInventoryAction } from '../inventory/actions';
import { changeStateAction } from '../spells/actions';
import { Pips } from './Pips';
import { useSheetEditable } from './SheetAccess';

/** Ein Pool des Bogens (Zauberplätze, Kampfrausch …) oder die Ladungen eines Gegenstands */
export type PipTarget =
  { readonly kind: 'pool'; readonly poolId: string } | { readonly kind: 'charges'; readonly entryId: InventoryEntryId };

/** Mehr Punkte passen nicht in eine Zeile; größere Vorräte (Handauflegen, Ki) werden gezählt. */
const MAX_PIPS = 12;

interface UsePipsProps {
  readonly characterId: string;
  readonly target: PipTarget;
  /** Wofür die Punkte stehen – für Vorleser, etwa „Kampfrausch“ */
  readonly label: string;
  readonly remaining: number;
  readonly maximum: number;
  readonly square?: boolean;
}

/**
 * Abhaken per Klick: Ein voller Punkt verbraucht ihn und alle rechts davon, ein leerer holt bis zu ihm zurück. Die
 * Anzeige springt sofort um und folgt danach dem Server.
 */
export function UsePips(props: UsePipsProps) {
  const editable = useSheetEditable();
  const [remaining, setRemaining] = useOptimistic(props.remaining);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const change = (next: number) =>
    startTransition(async () => {
      setRemaining(next);
      const state = await send(props, remaining - next);
      setError(state.status === 'error' ? state.message : null);
    });
  if (!editable) {
    return <Pips remaining={props.remaining} maximum={props.maximum} square={props.square} />;
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1 gap-y-0.5" aria-busy={pending}>
      {props.maximum > MAX_PIPS ? (
        <Counter {...props} remaining={remaining} onChange={change} />
      ) : (
        <PipButtons {...props} remaining={remaining} onChange={change} />
      )}
      {error !== null && (
        <span role="alert" className="basis-full text-xs text-destructive">
          {error}
        </span>
      )}
    </span>
  );
}

function PipButtons(props: UsePipsProps & { readonly onChange: (next: number) => void }) {
  const t = useTranslations('characters.sheet');
  return (
    <>
      <span className="sr-only">{t('remaining', { remaining: props.remaining, maximum: props.maximum })}</span>
      {Array.from({ length: props.maximum }, (_, index) => {
        const full = index < props.remaining;
        return (
          <button
            key={index}
            type="button"
            aria-label={t(full ? 'spendUse' : 'regainUse', { label: props.label, number: index + 1 })}
            onClick={() => props.onChange(full ? index : index + 1)}
            className="group grid size-7 place-items-center rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span
              aria-hidden
              className={cn(
                'size-4 border transition-colors',
                props.square === true ? 'rounded' : 'rounded-full',
                full
                  ? 'border-primary bg-primary shadow-[0_0_8px_rgb(214_168_79/0.35)]'
                  : 'border-buff-border group-hover:border-primary',
              )}
            />
          </button>
        );
      })}
    </>
  );
}

function Counter(props: UsePipsProps & { readonly onChange: (next: number) => void }) {
  const t = useTranslations('characters.sheet');
  return (
    <>
      <button
        type="button"
        aria-label={t('spendOne', { label: props.label })}
        disabled={props.remaining === 0}
        onClick={() => props.onChange(props.remaining - 1)}
        className="grid size-8 place-items-center rounded-md border border-buff-border text-buff-foreground disabled:opacity-40"
      >
        <Minus aria-hidden className="size-4" />
      </button>
      <span className="min-w-14 text-center text-heading tabular-nums">
        {props.remaining} / {props.maximum}
      </span>
      <button
        type="button"
        aria-label={t('regainOne', { label: props.label })}
        disabled={props.remaining === props.maximum}
        onClick={() => props.onChange(props.remaining + 1)}
        className="grid size-8 place-items-center rounded-md border border-buff-border text-buff-foreground disabled:opacity-40"
      >
        <Plus aria-hidden className="size-4" />
      </button>
    </>
  );
}

/** `spent` > 0 verbraucht, < 0 holt zurück */
function send(props: UsePipsProps, spent: number): Promise<FormState> {
  const { characterId, target } = props;
  if (target.kind === 'charges') {
    return changeInventoryAction(characterId, { kind: 'useCharges', entryId: target.entryId, delta: spent });
  }
  return changeStateAction(
    characterId,
    spent > 0
      ? { kind: 'spendResource', poolId: target.poolId, amount: spent }
      : { kind: 'regainResource', poolId: target.poolId, amount: -spent },
  );
}
