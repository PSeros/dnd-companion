'use client';

import type { StateChange } from '@dnd/application';
import type { DeathSaves, DeathSaveStatus } from '@dnd/domain';
import { Dices, Heart, Skull } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { rollDieAction } from '../../dice/actions';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from '../sheet/SheetAccess';
import { parseRoll } from './numberInput';

const MARKS = [1, 2, 3] as const;
const D20 = 20;

/** Bei 0 TP: Herzen und Totenköpfe (antippen korrigiert), darunter der eingetippte oder gewürfelte W20 */
export function DeathSavesPanel(props: {
  readonly characterId: string;
  readonly saves: DeathSaves;
  readonly status: DeathSaveStatus;
}) {
  const t = useTranslations('characters.hitPoints');
  const editable = useSheetEditable();
  const [natural, setNatural] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const send = (change: StateChange, after?: () => void) =>
    startTransition(async () => {
      const state = await changeStateAction(props.characterId, change);
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        after?.();
      }
    });
  const rolled = parseRoll(natural, D20);
  return (
    <section aria-label={t('deathSaves')} className="space-y-2.5">
      <p className="text-[11px] tracking-widest text-condition-foreground uppercase">{t('deathSaves')}</p>
      <div className="grid grid-cols-2 gap-2">
        <MarkRow
          label={t('successes')}
          count={props.saves.successes}
          mark="success"
          editable={editable && !pending}
          onChange={(delta) => send({ kind: 'adjustDeathSaves', mark: 'success', delta })}
        />
        <MarkRow
          label={t('failures')}
          count={props.saves.failures}
          mark="failure"
          editable={editable && !pending}
          onChange={(delta) => send({ kind: 'adjustDeathSaves', mark: 'failure', delta })}
        />
      </div>
      {editable && props.status === 'dying' && (
        <form
          className="flex gap-1.5"
          onSubmit={(event) => {
            event.preventDefault();
            if (rolled !== null) {
              send({ kind: 'deathSave', natural: rolled }, () => setNatural(''));
            }
          }}
        >
          <label htmlFor="death-save-natural" className="sr-only">
            {t('natural')}
          </label>
          <input
            id="death-save-natural"
            inputMode="numeric"
            autoComplete="off"
            placeholder="W20"
            value={natural}
            onChange={(event) => setNatural(event.target.value)}
            className="h-11 min-w-0 flex-1 rounded-xl border border-primary bg-background px-3 text-center text-lg font-semibold text-heading tabular-nums focus-visible:outline-none"
          />
          <Button type="submit" variant="outline" className="h-11" disabled={rolled === null || pending}>
            {t('record')}
          </Button>
          <button
            type="button"
            aria-label={t('rollInApp')}
            title={t('rollInApp')}
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                const value = await rollDieAction(D20);
                setNatural(value === null ? '' : String(value));
              })
            }
            className="inline-flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-input bg-accent text-foreground hover:bg-accent/70 disabled:opacity-50"
          >
            <Dices aria-hidden className="size-5" />
          </button>
        </form>
      )}
      {error !== null && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}

/** Gefüllte Zeichen nehmen eins weg, leere setzen eins dazu. */
function MarkRow(props: {
  readonly label: string;
  readonly count: number;
  readonly mark: 'success' | 'failure';
  readonly editable: boolean;
  readonly onChange: (delta: 1 | -1) => void;
}) {
  const t = useTranslations('characters.hitPoints');
  const success = props.mark === 'success';
  const Icon = success ? Heart : Skull;
  return (
    <div className="rounded-xl border px-2 py-2 text-center">
      <p className="mb-1 text-xs text-muted-foreground">
        {props.label} <span className="sr-only">{props.count}</span>
      </p>
      <div className="flex justify-center">
        {MARKS.map((position) => {
          const filled = position <= props.count;
          const label = t(`${filled ? 'remove' : 'set'}${success ? 'Success' : 'Failure'}`);
          return (
            <button
              key={position}
              type="button"
              aria-label={label}
              title={props.editable ? label : undefined}
              disabled={!props.editable}
              onClick={() => props.onChange(filled ? -1 : 1)}
              className="inline-flex size-9 items-center justify-center rounded-lg enabled:hover:bg-accent disabled:cursor-default"
            >
              <Icon
                aria-hidden
                className={cn(
                  'size-5.5',
                  !filled && 'text-input',
                  filled && success && 'fill-hp-high text-hp-high',
                  filled && !success && 'text-destructive',
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
