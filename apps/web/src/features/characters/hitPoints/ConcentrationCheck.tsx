'use client';

import { Check, Target, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { changeStateAction } from '../spells/actions';
import { parseAmount } from './numberInput';

/**
 * Über der ganzen Karte: Wer sich konzentriert, trägt nach Schaden den Rettungswurf ein oder entscheidet per Haken
 * und Kreuz. Ein eingetipptes Ergebnis hebt die passende Antwort hervor; Enter wählt sie.
 */
export function ConcentrationCheck(props: {
  readonly characterId: string;
  readonly spell: string;
  readonly dc: number;
  readonly onClose: () => void;
}) {
  const t = useTranslations('characters.hitPoints');
  const [result, setResult] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const rolled = parseAmount(result);
  const suggestion = rolled === null ? null : rolled >= props.dc;
  const lose = () =>
    startTransition(async () => {
      const state = await changeStateAction(props.characterId, { kind: 'endConcentration' });
      if (state.status === 'error') {
        setError(state.message);
        return;
      }
      props.onClose();
    });
  const answer = (held: boolean) => (held ? props.onClose() : lose());
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/75 px-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="concentration-check"
        className="w-full space-y-3 rounded-2xl border border-primary bg-popover p-4 shadow-lg ring-4 shadow-primary/20 ring-primary/15"
      >
        <div className="space-y-0.5">
          <h2
            id="concentration-check"
            className="flex items-center gap-2 font-sans text-base font-semibold tracking-normal text-buff-foreground normal-case"
          >
            <Target aria-hidden className="size-4.5 shrink-0" />
            {t('concentrationCheck', { spell: props.spell })}
          </h2>
          <p className="pl-6.5 text-sm font-semibold text-heading">{t('concentrationSave', { dc: props.dc })}</p>
        </div>
        <form
          className="flex gap-1.5"
          onSubmit={(event) => {
            event.preventDefault();
            if (suggestion !== null) {
              answer(suggestion);
            }
          }}
        >
          <label htmlFor="concentration-result" className="sr-only">
            {t('saveResult')}
          </label>
          <input
            id="concentration-result"
            autoFocus
            inputMode="numeric"
            autoComplete="off"
            placeholder={t('saveResult')}
            value={result}
            onChange={(event) => setResult(event.target.value)}
            className="h-11 min-w-0 flex-1 rounded-xl border border-primary bg-background px-3 text-lg font-semibold text-heading tabular-nums focus-visible:outline-none"
          />
          <AnswerButton held pending={pending} suggested={suggestion === true} onClick={() => answer(true)} />
          <AnswerButton held={false} pending={pending} suggested={suggestion === false} onClick={() => answer(false)} />
        </form>
        {error !== null && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
      </section>
    </div>
  );
}

function AnswerButton(props: {
  readonly held: boolean;
  readonly pending: boolean;
  readonly suggested: boolean;
  readonly onClick: () => void;
}) {
  const t = useTranslations('characters.hitPoints');
  const label = t(props.held ? 'held' : 'lost');
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={props.pending}
      onClick={props.onClick}
      className={cn(
        'inline-flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border disabled:opacity-50',
        props.held
          ? 'border-hp-high/40 bg-hp-high/10 text-hp-high hover:bg-hp-high/20'
          : 'border-condition-border bg-condition text-condition-foreground hover:bg-condition/70',
        props.suggested && 'ring-2 ring-primary ring-offset-2 ring-offset-background',
      )}
    >
      {props.held ? <Check aria-hidden className="size-5" /> : <X aria-hidden className="size-5" />}
    </button>
  );
}
