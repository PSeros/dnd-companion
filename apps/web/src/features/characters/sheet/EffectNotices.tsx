'use client';

import type { Effect } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';
import { ChangeButton } from '../spells/ChangeButton';
import { effectsFromOthers } from './effectBadgePresenter';

const VISIBLE_MS = 10_000;

/**
 * Kündigt an, was ein Kamerad gerade auf diesen Charakter gewirkt hat. Was beim Öffnen schon da ist, gilt als gesehen,
 * einen Lesestatus auf dem Server braucht es dafür nicht.
 */
export function EffectNotices(props: {
  readonly characterId: string;
  readonly characterName: string;
  readonly effects: readonly Effect[];
}) {
  const [seen, setSeen] = useState(() => new Set(props.effects.map(({ id }) => id)));
  const markSeen = useCallback((id: string) => setSeen((current) => new Set(current).add(id)), []);
  const fresh = effectsFromOthers(props.effects, props.characterName).filter(({ id }) => !seen.has(id));
  if (fresh.length === 0) {
    return null;
  }
  return (
    <div className="fixed right-4 bottom-24 z-50 flex w-[min(22.5rem,calc(100vw-2rem))] flex-col gap-2">
      {fresh.map((effect) => (
        <Notice key={effect.id} characterId={props.characterId} effect={effect} onSeen={markSeen} />
      ))}
    </div>
  );
}

function Notice(props: {
  readonly characterId: string;
  readonly effect: Effect;
  readonly onSeen: (id: string) => void;
}) {
  const t = useTranslations('characters.effects');
  const { effect, onSeen } = props;
  useEffect(() => {
    const timer = setTimeout(() => onSeen(effect.id), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [effect.id, onSeen]);
  const caster = effect.casterName ?? '';
  return (
    <div
      role="status"
      className="flex items-center gap-3 rounded-2xl border border-buff-border bg-popover px-3.5 py-3 text-sm shadow-xl"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-buff-foreground">
        {caster.slice(0, 2).toUpperCase()}
      </span>
      <span className="min-w-0 flex-1">
        <strong className="font-semibold text-heading">{caster}</strong> {t('castsOnYou', { name: effect.name })}
      </span>
      <ChangeButton
        characterId={props.characterId}
        request={{ kind: 'state', change: { kind: 'endEffect', effectId: effect.id } }}
        className="min-h-11 shrink-0 rounded-xl border px-3 text-sm hover:bg-secondary"
      >
        {t('remove')}
      </ChangeButton>
    </div>
  );
}
