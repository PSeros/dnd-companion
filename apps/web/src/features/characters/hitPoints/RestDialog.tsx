'use client';

import type { StateChange } from '@dnd/application';
import type { HitDie, InventoryEntryId } from '@dnd/domain';
import { ArrowRight, Dices, Flame, Moon, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { rollDieAction } from '../../dice/actions';
import { signed } from '../wizard/wizardLabels';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from '../sheet/SheetAccess';
import { itemRestAfter, type ItemRestRow } from './itemRestPreview';
import { parseAmount, parseRoll } from './numberInput';
import { hitPointsAfterHitDice, type RestGain, type RestPreview } from './restPreview';

type RestKind = 'short' | 'long';

interface HitDieRoll {
  readonly key: number;
  readonly die: HitDie;
  readonly text: string;
}

/** Das Mond-Icon an den TP öffnet beide Rasten; was zurückkommt, steht vor dem Bestätigen da. */
export function RestDialog(props: { readonly characterId: string; readonly preview: RestPreview }) {
  const t = useTranslations('characters.rest');
  const editable = useSheetEditable();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<RestKind>('short');
  if (!editable) {
    return null;
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={t('open')}
          title={t('open')}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-input bg-accent text-buff-foreground hover:border-primary"
        >
          <Moon aria-hidden className="size-4.5" />
        </button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] flex-col gap-4 overflow-y-auto sm:max-w-md">
        <DialogTitle className="font-display text-xl">{t('open')}</DialogTitle>
        <div role="radiogroup" aria-label={t('open')} className="grid grid-cols-2 gap-1 rounded-xl border p-1">
          <KindButton kind="short" current={kind} onSelect={setKind} />
          <KindButton kind="long" current={kind} onSelect={setKind} />
        </div>
        {kind === 'short' ? (
          <ShortRest characterId={props.characterId} preview={props.preview} onDone={() => setOpen(false)} />
        ) : (
          <LongRest characterId={props.characterId} preview={props.preview} onDone={() => setOpen(false)} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function KindButton(props: {
  readonly kind: RestKind;
  readonly current: RestKind;
  readonly onSelect: (kind: RestKind) => void;
}) {
  const t = useTranslations('characters.rest');
  const Icon = props.kind === 'short' ? Flame : Moon;
  const selected = props.kind === props.current;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => props.onSelect(props.kind)}
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-muted-foreground',
        selected && 'bg-secondary text-secondary-foreground',
      )}
    >
      <Icon aria-hidden className="size-4" />
      {t(props.kind)}
    </button>
  );
}

function ShortRest(props: {
  readonly characterId: string;
  readonly preview: RestPreview;
  readonly onDone: () => void;
}) {
  const t = useTranslations('characters.rest');
  const { preview } = props;
  const [rolls, setRolls] = useState<readonly HitDieRoll[]>([]);
  const [nextKey, setNextKey] = useState(0);
  const values = rolls.map((roll) => parseRoll(roll.text, roll.die));
  const complete = values.every((value) => value !== null);
  const after = hitPointsAfterHitDice(
    preview,
    values.map((value) => value ?? 0),
  );
  const add = (die: HitDie) => {
    setRolls([...rolls, { key: nextKey, die, text: '' }]);
    setNextKey(nextKey + 1);
  };
  const update = (key: number, text: string) =>
    setRolls(rolls.map((roll) => (roll.key === key ? { ...roll, text } : roll)));
  const [itemRolls, setItemRolls] = useState<ItemRolls>({});
  const change: StateChange = {
    kind: 'shortRest',
    hitDice: rolls.map((roll, index) => ({ die: roll.die, rolled: values[index] ?? 0 })),
    ...rechargesOf(preview.items.shortRest, itemRolls),
  };
  return (
    <>
      {preview.hitDice.map(({ die, remaining, total }) => {
        const left = remaining - rolls.filter((roll) => roll.die === die).length;
        return (
          <div key={die} className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">
              {t('hitDiceLeft', { die, modifier: signed(preview.constitutionModifier), remaining: left, total })}
            </span>
            <Button type="button" size="sm" variant="outline" disabled={left === 0} onClick={() => add(die)}>
              {t('spendHitDie', { die })}
            </Button>
          </div>
        );
      })}
      {rolls.length > 0 && (
        <ul className="space-y-1.5">
          {rolls.map((roll, index) => (
            <HitDieRollRow
              key={roll.key}
              roll={roll}
              index={index + 1}
              healed={values[index] == null ? null : Math.max(0, (values[index] ?? 0) + preview.constitutionModifier)}
              onChange={(text) => update(roll.key, text)}
              onRemove={() => setRolls(rolls.filter((candidate) => candidate.key !== roll.key))}
            />
          ))}
        </ul>
      )}
      <HitPointPreview before={preview.hitPoints} after={after} maximum={preview.hitPointMaximum} />
      <GainList gains={preview.shortRest} />
      <ItemRecharges
        title={t('items')}
        rows={preview.items.shortRest}
        rolls={itemRolls}
        onRoll={(entryId, text) => setItemRolls({ ...itemRolls, [entryId]: text })}
      />
      <Finish change={change} disabled={!complete} label={t('finishShort')} {...props} />
    </>
  );
}

function HitDieRollRow(props: {
  readonly roll: HitDieRoll;
  readonly index: number;
  readonly healed: number | null;
  readonly onChange: (text: string) => void;
  readonly onRemove: () => void;
}) {
  const t = useTranslations('characters.rest');
  const tHitPoints = useTranslations('characters.hitPoints');
  const [pending, startTransition] = useTransition();
  const { die } = props.roll;
  const id = `hit-die-roll-${props.roll.key}`;
  return (
    <li className="flex items-center gap-2 rounded-xl border bg-card px-2 py-1.5">
      <label htmlFor={id} className="w-10 text-sm font-semibold text-buff-foreground">
        W{die}
        <span className="sr-only">{t('roll', { index: props.index, die })}</span>
      </label>
      <input
        id={id}
        autoFocus
        inputMode="numeric"
        autoComplete="off"
        value={props.roll.text}
        onChange={(event) => props.onChange(event.target.value)}
        className="h-10 w-16 rounded-lg border border-primary bg-background text-center text-lg font-semibold text-heading tabular-nums focus-visible:outline-none"
      />
      <button
        type="button"
        aria-label={tHitPoints('rollInApp')}
        title={tHitPoints('rollInApp')}
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const value = await rollDieAction(die);
            props.onChange(value === null ? '' : String(value));
          })
        }
        className="inline-flex size-10 items-center justify-center rounded-lg border border-input bg-accent hover:bg-accent/70 disabled:opacity-50"
      >
        <Dices aria-hidden className="size-4.5" />
      </button>
      <span className="ml-auto text-sm font-semibold text-hp-high">
        {props.healed === null ? '' : t('healed', { value: props.healed })}
      </span>
      <button
        type="button"
        aria-label={t('removeRoll')}
        title={t('removeRoll')}
        onClick={props.onRemove}
        className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent"
      >
        <X aria-hidden className="size-4" />
      </button>
    </li>
  );
}

function HitPointPreview(props: { readonly before: number; readonly after: number; readonly maximum: number }) {
  const t = useTranslations('characters.sheet');
  const total = Math.max(1, props.maximum);
  return (
    <div className="border-t pt-3">
      <p className="flex items-baseline justify-between">
        <span className="text-sm text-muted-foreground">{t('hitPoints')}</span>
        <span className="text-lg font-semibold text-heading tabular-nums">
          {props.before}
          {props.after !== props.before && (
            <>
              {' '}
              <ArrowRight aria-hidden className="inline size-4" /> {props.after}
            </>
          )}{' '}
          <span className="text-sm font-normal text-muted-foreground">/ {props.maximum}</span>
        </span>
      </p>
      <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-border">
        <div className="bg-destructive" style={{ width: `${Math.round((props.before / total) * 100)}%` }} />
        <div className="bg-hp-high" style={{ width: `${Math.round(((props.after - props.before) / total) * 100)}%` }} />
      </div>
    </div>
  );
}

function LongRest(props: { readonly characterId: string; readonly preview: RestPreview; readonly onDone: () => void }) {
  const t = useTranslations('characters.rest');
  const gains = props.preview.longRest;
  const rows = props.preview.items.longRest;
  const [itemRolls, setItemRolls] = useState<ItemRolls>({});
  return (
    <>
      {gains === null ? (
        <p className="text-sm text-muted-foreground">{t('needsHitPoint')}</p>
      ) : (
        <>
          <GainList gains={gains} />
          <ItemRecharges
            title={t('dawn')}
            rows={rows}
            rolls={itemRolls}
            onRoll={(entryId, text) => setItemRolls({ ...itemRolls, [entryId]: text })}
          />
        </>
      )}
      <Finish
        change={{ kind: 'longRest', ...rechargesOf(rows, itemRolls) }}
        disabled={gains === null}
        label={t('finishLong')}
        {...props}
      />
    </>
  );
}

/** Eingetippte Würfe je Eintrag, solange es noch Text ist */
type ItemRolls = Readonly<Record<string, string>>;

/** Nur passende Würfe gehen mit; ein leeres Feld lässt den Verbrauch stehen. */
function rechargesOf(
  rows: readonly ItemRestRow[],
  rolls: ItemRolls,
): Pick<Extract<StateChange, { kind: 'longRest' }>, 'recharges'> {
  const recharges = rows.flatMap((row) => {
    const rolled = row.dice === null ? null : parseAmount(rolls[row.entryId] ?? '');
    return rolled === null ? [] : [{ entryId: row.entryId as InventoryEntryId, rolled }];
  });
  return recharges.length === 0 ? {} : { recharges };
}

/** Morgengrauen: Gegenstände laden auf, gewürfeltes Aufladen wird eingetippt. */
function ItemRecharges(props: {
  readonly title: string;
  readonly rows: readonly ItemRestRow[];
  readonly rolls: ItemRolls;
  readonly onRoll: (entryId: string, text: string) => void;
}) {
  if (props.rows.length === 0) {
    return null;
  }
  return (
    <section aria-label={props.title}>
      <p className="text-[11px] tracking-widest text-muted-foreground uppercase">{props.title}</p>
      <ul className="divide-y">
        {props.rows.map((row) => {
          const text = props.rolls[row.entryId] ?? '';
          const after = itemRestAfter(row, row.dice === null ? null : parseAmount(text));
          return (
            <li key={row.id} className="flex items-center gap-2.5 py-2 text-sm">
              <span className="flex-1 text-heading">{row.label}</span>
              {row.dice !== null && (
                <label className="flex items-center gap-2 text-muted-foreground">
                  {row.dice}
                  <input
                    inputMode="numeric"
                    autoComplete="off"
                    aria-label={`${row.label}: ${row.dice}`}
                    value={text}
                    onChange={(event) => props.onRoll(row.entryId, event.target.value)}
                    className="h-10 w-16 rounded-lg border border-input bg-background text-center text-base font-semibold text-heading tabular-nums focus-visible:border-primary focus-visible:outline-none"
                  />
                </label>
              )}
              <span
                className={cn(
                  'w-16 text-right tabular-nums',
                  after > row.before ? 'text-hp-high' : 'text-muted-foreground',
                )}
              >
                {row.before} <ArrowRight aria-hidden className="inline size-3.5" /> {after}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function GainList({ gains }: { readonly gains: readonly RestGain[] }) {
  const t = useTranslations('characters.rest');
  if (gains.length === 0) {
    return null;
  }
  return (
    <section aria-label={t('recharges')}>
      <p className="text-[11px] tracking-widest text-muted-foreground uppercase">{t('recharges')}</p>
      <ul className="divide-y">
        {gains.map((gain) => (
          <li key={gain.id} className="flex items-center justify-between py-2 text-sm">
            <span className="text-heading">{gain.label}</span>
            <span className={cn('tabular-nums', gain.after > gain.before ? 'text-hp-high' : 'text-muted-foreground')}>
              {gain.before} <ArrowRight aria-hidden className="inline size-3.5" /> {gain.after}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Finish(props: {
  readonly characterId: string;
  readonly change: StateChange;
  readonly disabled: boolean;
  readonly label: string;
  readonly onDone: () => void;
}) {
  const t = useTranslations('characters.rest');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const finish = () =>
    startTransition(async () => {
      const state = await changeStateAction(props.characterId, props.change);
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        props.onDone();
      }
    });
  return (
    <div className="space-y-2">
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <DialogClose asChild>
          <Button type="button" variant="outline">
            {t('cancel')}
          </Button>
        </DialogClose>
        <Button type="button" disabled={props.disabled || pending} aria-busy={pending} onClick={finish}>
          {props.label}
        </Button>
      </div>
    </div>
  );
}
