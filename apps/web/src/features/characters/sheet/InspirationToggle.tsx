'use client';

import type { Edition } from '@dnd/domain';
import { Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useOptimistic, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from './SheetAccess';

/** Ein Kästchen unter der Erschöpfung; wer den Bogen nur liest, sieht die Zeile erst mit Inspiration. */
export function InspirationToggle(props: {
  readonly characterId: string;
  readonly edition: Edition;
  readonly active: boolean;
}) {
  const t = useTranslations('characters.sheet.inspiration');
  const editable = useSheetEditable();
  const [active, setActive] = useOptimistic(props.active);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  if (!editable && !props.active) {
    return null;
  }
  const label = t(props.edition);
  const toggle = () =>
    startTransition(async () => {
      setActive(!active);
      const state = await changeStateAction(props.characterId, { kind: 'inspiration', active: !active });
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-3 text-sm">
      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
        <Sparkles aria-hidden className="size-4 text-buff-foreground" />
        {label}
      </span>
      {editable ? (
        <button
          type="button"
          role="switch"
          aria-checked={active}
          aria-label={label}
          aria-busy={pending}
          onClick={toggle}
          className="group grid size-7 cursor-pointer place-items-center rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <Box filled={active} hover />
        </button>
      ) : (
        <span className="grid size-7 place-items-center">
          <Box filled hover={false} />
        </span>
      )}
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
          ? 'border-buff-foreground bg-buff-foreground'
          : cn('border-buff-foreground/40', props.hover && 'group-hover:border-buff-foreground'),
      )}
    />
  );
}
