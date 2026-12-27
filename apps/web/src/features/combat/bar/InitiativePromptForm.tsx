'use client';

import type { InitiativePrompt } from '@dnd/application';
import { Check, Dices, Swords } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { signed } from '../../characters/wizard/wizardLabels';
import { rollDieAction } from '../../dice/actions';
import { enterInitiativeAction } from '../actions';
import { initiativeRollText, initiativeTotal } from '../encounterPresenter';
import { iconButton, INPUT_FEEDBACK } from '../controlStyles';

const D20 = 20;

/** Der Wurf fällt meist am Tisch: nur den W20 eintippen, der Bonus kommt dazu; der Würfel füllt nur das Feld. */
export function InitiativePromptForm({ prompt }: { readonly prompt: InitiativePrompt }) {
  const t = useTranslations('combat.bar');
  const [text, setText] = useState(initiativeRollText(prompt.initiative, prompt.modifier));
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const value = initiativeTotal(text, prompt.modifier);
  const saved = prompt.initiative !== null && value === prompt.initiative;
  const roll = () =>
    startTransition(async () => {
      const rolled = await rollDieAction(D20);
      if (rolled !== null) {
        setText(String(rolled));
      }
    });
  const submit = () =>
    startTransition(async () => {
      const state = await enterInitiativeAction(prompt.characterId, value);
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <form
      aria-label={t('initiativeOf', { name: prompt.name })}
      className="flex flex-wrap items-center gap-x-3 gap-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <span className="flex min-w-0 items-center gap-2">
        <Swords aria-hidden className="size-4.5 shrink-0 text-buff-foreground" />
        <strong className="truncate font-display font-semibold text-heading">{prompt.name}</strong>
      </span>
      <span className="ml-auto flex items-center gap-2">
        <input
          inputMode="numeric"
          aria-label={t(prompt.modifier === null ? 'initiative' : 'initiativeRoll')}
          placeholder={t('roll')}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className={cn(
            'h-11 w-20 rounded-lg border border-buff-border bg-background px-3 text-lg font-bold text-heading',
            INPUT_FEEDBACK,
          )}
        />
        {prompt.modifier !== null && <InitiativeSum modifier={prompt.modifier} total={value} />}
        <button
          type="button"
          aria-label={t('rollDie')}
          disabled={pending}
          onClick={roll}
          className={iconButton('buff')}
        >
          <Dices aria-hidden className="size-5" />
        </button>
        <button
          type="submit"
          aria-label={t(saved ? 'saved' : 'submit')}
          disabled={pending || value === null || saved}
          className={cn(iconButton(saved ? 'heal' : 'primary'), saved && 'disabled:opacity-100')}
        >
          <Check aria-hidden className="size-5" />
        </button>
      </span>
      {error !== null && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

/** „+3 = 17“; ohne Wurf nur der Bonus */
function InitiativeSum(props: { readonly modifier: number; readonly total: number | null }) {
  return (
    <output className="min-w-16 text-sm whitespace-nowrap text-muted-foreground">
      {signed(props.modifier)}
      {props.total !== null && (
        <>
          {' = '}
          <strong className="text-lg text-heading">{props.total}</strong>
        </>
      )}
    </output>
  );
}
