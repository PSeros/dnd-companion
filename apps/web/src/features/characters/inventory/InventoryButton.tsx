'use client';

import type { InventoryChange } from '@dnd/application';
import { type ReactNode, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { useSheetEditable } from '../sheet/SheetAccess';
import { changeInventoryAction } from './actions';

/** Ein Knopf, der eine Inventaränderung schickt; ein Fehler erscheint gleich daneben. */
export function InventoryButton(props: {
  readonly characterId: string;
  readonly change: InventoryChange;
  readonly label?: string;
  readonly pressed?: boolean;
  readonly disabled?: boolean;
  readonly title?: string;
  readonly className?: string;
  readonly children: ReactNode;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const editable = useSheetEditable();
  const run = () =>
    startTransition(async () => {
      const state = await changeInventoryAction(props.characterId, props.change);
      setError(state.status === 'error' ? state.message : null);
    });
  if (!editable) {
    // Nur lesend bleibt der Zustand sichtbar (Stern, Häkchen, Ladungen), ohne sich als Knopf auszugeben.
    return (
      <span aria-hidden className={props.className}>
        {props.children}
      </span>
    );
  }
  return (
    <>
      <button
        type="button"
        aria-label={props.label}
        aria-pressed={props.pressed}
        title={props.title}
        disabled={props.disabled === true || pending}
        aria-busy={pending}
        onClick={run}
        className={cn('disabled:cursor-not-allowed disabled:opacity-50', props.className)}
      >
        {props.children}
      </button>
      {error !== null && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </>
  );
}
