'use client';

import { EXHAUSTION_DEATH_LEVEL } from '@dnd/domain';
import { BatteryLow } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useOptimistic, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from './SheetAccess';

const LEVELS = Array.from({ length: EXHAUSTION_DEATH_LEVEL }, (_, index) => index + 1);

/**
 * Sechs Kästchen unten auf der Karte: Ein leeres setzt die Stufe bis zu ihm, ein volles nimmt es und alle rechts davon
 * zurück. Wer den Bogen nur liest, sieht die Zeile erst ab Stufe 1.
 */
export function ExhaustionPips(props: { readonly characterId: string; readonly level: number }) {
  const t = useTranslations('characters.sheet');
  const editable = useSheetEditable();
  const [level, setLevel] = useOptimistic(props.level);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  if (!editable && props.level === 0) {
    return null;
  }
  const change = (next: number) =>
    startTransition(async () => {
      setLevel(next);
      const state = await changeStateAction(props.characterId, { kind: 'exhaustion', delta: next - level });
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-3 text-sm">
      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
        <BatteryLow aria-hidden className="size-4 text-condition-foreground" />
        {t('exhaustionLabel')}
      </span>
      <span role="group" aria-label={t('exhaustion', { level })} aria-busy={pending} className="inline-flex">
        {LEVELS.map((step) =>
          editable ? (
            <button
              key={step}
              type="button"
              aria-label={t('exhaustionTo', { level: step <= level ? step - 1 : step })}
              onClick={() => change(step <= level ? step - 1 : step)}
              className="group grid size-7 place-items-center rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Box filled={step <= level} hover />
            </button>
          ) : (
            <span key={step} className="grid size-7 place-items-center">
              <Box filled={step <= level} hover={false} />
            </span>
          ),
        )}
      </span>
      {error !== null && (
        <span role="alert" className="basis-full text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}

function Box(props: { readonly filled: boolean; readonly hover: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'size-4 rounded border transition-colors',
        props.filled
          ? 'border-condition-foreground bg-condition-foreground'
          : cn('border-condition-foreground/40', props.hover && 'group-hover:border-condition-foreground'),
      )}
    />
  );
}
