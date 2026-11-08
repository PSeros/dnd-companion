'use client';

import type { Effect } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { ConditionMenu } from '../../shared/ConditionMenu';
import { changeStateAction } from '../spells/actions';
import { conditionOptions } from './effectBadgePresenter';

/** Beendet wird ein Zustand an seinem Zeichen am Bild. */
export function AddConditionMenu(props: { readonly characterId: string; readonly effects: readonly Effect[] }) {
  const t = useTranslations();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const options = conditionOptions(props.effects, t);
  const pick = (name: string) => {
    const condition = options.find((option) => option.name === name)?.condition;
    if (condition === undefined) {
      return;
    }
    startTransition(async () => {
      const state = await changeStateAction(props.characterId, { kind: 'addCondition', condition });
      setError(state.status === 'error' ? state.message : null);
    });
  };
  return (
    <>
      <ConditionMenu conditions={options.map(({ name }) => name)} disabled={pending} onPick={pick} />
      {error !== null && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </>
  );
}
