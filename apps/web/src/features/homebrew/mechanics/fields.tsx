'use client';

import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { CHIP, FIELD, SELECT } from '../../items/editor/editorStyles';
import { DURATION_UNITS, durationAmountOf, type DurationUnit, maximumAmount, roundsOf } from '../../shared/durations';

/** Ein Baustein des Baukastens: Titel, Entfernen und seine Felder */
export function Block(props: { readonly title: string; readonly onRemove: () => void; readonly children: ReactNode }) {
  const t = useTranslations('homebrew.mechanics');
  return (
    <section aria-label={props.title} className="space-y-4 rounded-xl border border-buff-border bg-background/40 p-4">
      <div className="flex items-center gap-2">
        <h3 className="flex-1 text-sm font-semibold text-heading">{props.title}</h3>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={t('removeBlock', { name: props.title })}
          onClick={props.onRemove}
        >
          <X aria-hidden />
        </Button>
      </div>
      {props.children}
    </section>
  );
}

export function Choice<T extends string>(props: {
  readonly label: string;
  readonly value: T;
  readonly options: readonly (readonly [T, string])[];
  readonly onChange: (value: T) => void;
}) {
  return (
    <label className={FIELD}>
      {props.label}
      <select value={props.value} onChange={(event) => props.onChange(event.target.value as T)} className={SELECT}>
        {props.options.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Ganze Zahl in Grenzen; unsinnige Eingaben werden zum Mindestwert, eine leere zu 0 (bzw. dem Mindestwert). */
export function NumberField(props: {
  readonly label: string;
  readonly value: number;
  readonly range: readonly [number, number];
  readonly onChange: (value: number) => void;
}) {
  const [min, max] = props.range;
  return (
    <label className={FIELD}>
      {props.label}
      <Input
        type="number"
        min={min}
        max={max}
        value={props.value}
        onChange={(event) => props.onChange(clamped(event.target.value, props.range))}
        className="h-9 w-20"
      />
    </label>
  );
}

/**
 * Eine Dauer, gespeichert in Runden: Zahl und Einheit. Wer die Einheit wechselt, meint dieselbe Zahl in der neuen
 * Einheit („10“ Runden → 10 Minuten).
 */
export function RoundsField(props: { readonly rounds: number; readonly onChange: (rounds: number) => void }) {
  const t = useTranslations('homebrew.mechanics');
  const [unit, setUnit] = useState<DurationUnit>(() => durationAmountOf(props.rounds).unit);
  const amount = Math.max(1, Math.round(props.rounds / roundsOf({ amount: 1, unit })));
  const change = (next: { readonly amount: number; readonly unit: DurationUnit }) =>
    props.onChange(roundsOf({ amount: Math.min(next.amount, maximumAmount(next.unit)), unit: next.unit }));
  return (
    <>
      <NumberField
        label={t('durationAmount')}
        value={amount}
        range={[1, maximumAmount(unit)]}
        onChange={(value) => change({ amount: value, unit })}
      />
      <Choice
        label={t('durationUnit')}
        value={unit}
        options={DURATION_UNITS.map((value) => [value, t(`durationUnits.${value}`)])}
        onChange={(value) => {
          setUnit(value);
          change({ amount, unit: value });
        }}
      />
    </>
  );
}

export function clamped(text: string, [min, max]: readonly [number, number]): number {
  const value = Math.trunc(Number(text.replace('−', '-')));
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
}

/** Mehrfachwahl als Chips: Attribute, Fertigkeiten, Zustände */
export function ChipToggles<T extends string>(props: {
  readonly label: string;
  readonly values: readonly T[];
  readonly options: readonly (readonly [T, string])[];
  readonly onChange: (values: readonly T[]) => void;
}) {
  const toggle = (value: T) =>
    props.onChange(props.values.includes(value) ? props.values.filter((v) => v !== value) : [...props.values, value]);
  return (
    <fieldset className="space-y-1.5">
      <legend className="mb-1.5 text-xs text-muted-foreground">{props.label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {props.options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={props.values.includes(value)}
            onClick={() => toggle(value)}
            className={cn(CHIP, 'min-h-7 px-2.5 text-xs')}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
