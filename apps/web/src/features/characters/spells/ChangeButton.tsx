'use client';

import type { SpellChange, StateChange } from '@dnd/application';
import { type ReactNode, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import type { FormState } from '../../shared/formState';
import { useSheetEditable } from '../sheet/SheetAccess';
import { changeSpellsAction, changeStateAction } from './actions';

/** Eine Änderung am Spielstand (Zauber wirken, Konzentration beenden) oder an den Zaubern (vorbereiten) */
export type SheetRequest =
  { readonly kind: 'state'; readonly change: StateChange } | { readonly kind: 'spells'; readonly change: SpellChange };

/** Ein Knopf, der eine Änderung schickt; ein Fehler erscheint gleich daneben. Nur lesend verschwindet er. */
export function ChangeButton(props: {
  readonly characterId: string;
  readonly request: SheetRequest;
  readonly label?: string;
  readonly pressed?: boolean;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly onDone?: () => void;
  readonly children: ReactNode;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const editable = useSheetEditable();
  if (!editable) {
    return null;
  }
  const run = () =>
    startTransition(async () => {
      const state = await send(props.characterId, props.request);
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        props.onDone?.();
      }
    });
  return (
    <>
      <button
        type="button"
        aria-label={props.label}
        aria-pressed={props.pressed}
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

function send(characterId: string, request: SheetRequest): Promise<FormState> {
  return request.kind === 'state'
    ? changeStateAction(characterId, request.change)
    : changeSpellsAction(characterId, request.change);
}
