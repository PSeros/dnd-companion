'use client';

import { Dices, HeartPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { rollDieAction } from '../../dice/actions';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from '../sheet/SheetAccess';
import { parseRoll } from './numberInput';

export interface HealingSlot {
  readonly poolId: string;
  readonly label: string;
  readonly level: number;
  readonly remaining: number;
}

/** Kampf-Tiergestalt: Platz wählen, die gewürfelten W8 (je Grad einer) eintippen oder würfeln, heilen */
export function SlotHealingControls(props: {
  readonly characterId: string;
  readonly name: string;
  readonly die: number;
  readonly slots: readonly HealingSlot[];
}) {
  const t = useTranslations('characters.wildShape.slotHealing');
  const tHitPoints = useTranslations('characters.hitPoints');
  const editable = useSheetEditable();
  const [poolId, setPoolId] = useState(props.slots[0]?.poolId ?? '');
  const [rolled, setRolled] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const slot = props.slots.find((candidate) => candidate.poolId === poolId) ?? props.slots[0];
  if (!editable || slot === undefined) {
    return null;
  }
  const dice = `${slot.level}W${props.die}`;
  const total = parseRoll(rolled, slot.level * props.die);
  const valid = total !== null && total >= slot.level;
  const heal = () =>
    startTransition(async () => {
      if (!valid) {
        return;
      }
      const state = await changeStateAction(props.characterId, {
        kind: 'slotHealing',
        poolId: slot.poolId,
        rolled: total,
      });
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        setRolled('');
      }
    });
  return (
    <form
      aria-label={props.name}
      className="space-y-1.5 rounded-xl border border-buff-border bg-buff/40 p-2.5"
      onSubmit={(event) => {
        event.preventDefault();
        heal();
      }}
    >
      <p className="text-[11px] tracking-widest text-buff-foreground uppercase">{props.name}</p>
      <div className="flex gap-1.5">
        <label htmlFor="slot-healing-slot" className="sr-only">
          {t('slot')}
        </label>
        <select
          id="slot-healing-slot"
          value={slot.poolId}
          onChange={(event) => setPoolId(event.target.value)}
          className="h-11 min-w-0 flex-1 rounded-xl border border-input bg-background px-2 text-sm text-foreground"
        >
          {props.slots.map((option) => (
            <option key={option.poolId} value={option.poolId}>
              {t('slotOption', { grade: option.label, remaining: option.remaining })}
            </option>
          ))}
        </select>
        <label htmlFor="slot-healing-rolled" className="sr-only">
          {t('rolled')} ({dice})
        </label>
        <input
          id="slot-healing-rolled"
          inputMode="numeric"
          autoComplete="off"
          placeholder={dice}
          value={rolled}
          onChange={(event) => setRolled(event.target.value)}
          className="h-11 w-16 rounded-xl border border-primary bg-background text-center text-lg font-semibold text-heading tabular-nums focus-visible:outline-none"
        />
        <button
          type="button"
          aria-label={tHitPoints('rollInApp')}
          title={tHitPoints('rollInApp')}
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const value = await rollDieAction(props.die, slot.level);
              setRolled(value === null ? '' : String(value));
            })
          }
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-input bg-accent hover:bg-accent/70 disabled:opacity-50"
        >
          <Dices aria-hidden className="size-5" />
        </button>
        <button
          type="submit"
          aria-label={t('heal')}
          title={t('heal')}
          disabled={!valid || pending}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hp-high/40 bg-hp-high/10 text-hp-high hover:bg-hp-high/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <HeartPlus aria-hidden className="size-5" />
        </button>
      </div>
      {error !== null && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
