'use client';

import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { assignCharacterAction } from '../actions';

type Field = 'characterId' | 'campaignId';

/** Im Bogen steht der Charakter fest und man wählt das Abenteuer, bei den Helden umgekehrt. */
export function AssignCharacterForm(props: {
  readonly fixed: { readonly name: Field; readonly value: string };
  readonly choice: {
    readonly name: Field;
    readonly label: string;
    readonly options: readonly { readonly value: string; readonly label: string }[];
  };
  readonly submit: string;
}) {
  const [state, formAction, pending] = useActionState(assignCharacterAction, IDLE_FORM_STATE);
  const { choice } = props;
  return (
    <form action={formAction} className="flex flex-wrap items-end gap-2">
      <input type="hidden" name={props.fixed.name} value={props.fixed.value} />
      <label className="flex min-w-0 flex-[1_1_12rem] flex-col gap-1.5 text-xs text-muted-foreground">
        {choice.label}
        <select
          name={choice.name}
          className="h-10 w-full rounded-md border border-input bg-background px-2 text-sm text-foreground"
        >
          {choice.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <Button type="submit" disabled={pending} className="h-10">
        {props.submit}
      </Button>
      <div className="basis-full empty:hidden">
        <FormError state={state} />
      </div>
    </form>
  );
}
