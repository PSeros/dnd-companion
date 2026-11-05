'use client';

import { HeartCrack, HeartPlus, ShieldPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { parseAmount } from '../../characters/hitPoints/numberInput';
import { iconButton, INPUT_FEEDBACK } from '../controlStyles';

export type AmountKind = 'damage' | 'heal' | 'temporaryHitPoints';

const BUTTONS = {
  damage: { Icon: HeartCrack, tone: 'damage' },
  heal: { Icon: HeartPlus, tone: 'heal' },
  temporaryHitPoints: { Icon: ShieldPlus, tone: 'buff' },
} as const;

/** Betrag und Icons wie auf der Charakterkarte; der Betrag wird gerechnet wie eingetippt. */
export function AmountField(props: {
  readonly kinds: readonly AmountKind[];
  /** „Goblin 1“ oder „allen Ausgewählten“: unterscheidet die Felder für Screenreader */
  readonly target: string;
  readonly disabled: boolean;
  readonly onApply: (kind: AmountKind, amount: number, done: () => void) => void;
}) {
  const t = useTranslations('combat.amount');
  const [text, setText] = useState('');
  const amount = parseAmount(text);
  return (
    <span className="flex gap-1">
      <input
        inputMode="numeric"
        aria-label={t('label', { target: props.target })}
        placeholder={t('placeholder')}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className={cn('h-11 w-16 rounded-lg border border-input bg-background px-2 text-sm', INPUT_FEEDBACK)}
      />
      {props.kinds.map((kind) => {
        const { Icon, tone } = BUTTONS[kind];
        return (
          <button
            key={kind}
            type="button"
            aria-label={t(kind, { target: props.target })}
            disabled={props.disabled || amount === null}
            onClick={() => amount !== null && props.onApply(kind, amount, () => setText(''))}
            className={iconButton(tone)}
          >
            <Icon aria-hidden className="size-4.5" />
          </button>
        );
      })}
    </span>
  );
}
