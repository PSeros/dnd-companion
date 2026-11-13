'use client';

import type { CompanionChange, SpellChange, StateChange, WildShapeChange } from '@dnd/application';
import { type ReactNode, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import type { FormState } from '../../shared/formState';
import { useSheetEditable } from '../sheet/SheetAccess';
import { changeCompanionsAction } from '../companions/actions';
import { changeSpellsAction, changeStateAction, changeWildShapeAction } from './actions';

/** Eine Änderung am Spielstand (Zauber wirken, Konzentration beenden), an den Zaubern, der Tiergestalt oder den Gefährten */
export type SheetRequest =
  | { readonly kind: 'state'; readonly change: StateChange }
  | { readonly kind: 'spells'; readonly change: SpellChange }
  | { readonly kind: 'wildShape'; readonly change: WildShapeChange }
  | { readonly kind: 'companions'; readonly change: CompanionChange };

/** Ein Knopf, der eine Änderung schickt; ein Fehler erscheint gleich daneben. Nur lesend verschwindet er. */
export function ChangeButton(props: {
  readonly characterId: string;
  readonly request: SheetRequest;
  readonly label?: string;
  readonly pressed?: boolean;
  readonly disabled?: boolean;
  /** Warum der Knopf gesperrt ist */
  readonly title?: string;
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

function send(characterId: string, request: SheetRequest): Promise<FormState> {
  switch (request.kind) {
    case 'state':
      return changeStateAction(characterId, request.change);
    case 'spells':
      return changeSpellsAction(characterId, request.change);
    case 'wildShape':
      return changeWildShapeAction(characterId, request.change);
    case 'companions':
      return changeCompanionsAction(characterId, request.change);
  }
}
