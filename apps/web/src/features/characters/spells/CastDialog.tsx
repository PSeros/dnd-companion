'use client';

import { maximumTargets } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { ChangeButton } from './ChangeButton';
import {
  type CastDialogModel,
  type CastOption,
  type CastTarget,
  endsConcentration,
  type SpellRowModel,
} from './spellsPresenter';

interface CastDialogProps {
  readonly characterId: string;
  readonly row: SpellRowModel;
  readonly dialog: CastDialogModel;
  readonly targets: readonly CastTarget[];
  readonly concentratingOn: string | null;
}

/** Zauber mit Wirkung: erst die Ziele und den Platz wählen, dann wirken */
export function CastDialog(props: CastDialogProps) {
  const t = useTranslations('characters.spells');
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="min-h-9 rounded-lg border border-primary px-3 text-sm font-medium text-buff-foreground hover:bg-secondary">
        {t('cast')}
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-3.5 border-buff-border sm:max-w-xl">
        <CastForm {...props} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

/** Lebt nur, solange der Dialog offen ist: Beim nächsten Öffnen beginnt die Auswahl neu. */
function CastForm(props: CastDialogProps & { readonly onDone: () => void }) {
  const t = useTranslations('characters.spells');
  const { row, dialog, targets, characterId } = props;
  const options = optionsOf(row, t);
  const [chosen, setChosen] = useState(options.find((option) => option.remaining !== 0));
  const [selected, setSelected] = useState(initialTargets(targets));
  const maximum = maximumTargets(dialog.targets, { spellLevel: row.level, slotLevel: chosen?.slotLevel ?? null });
  const tooMany = selected.length > maximum;
  const toggle = (id: string) =>
    setSelected(selected.includes(id) ? selected.filter((other) => other !== id) : [...selected, id]);
  return (
    <>
      <div className="pr-8">
        <DialogTitle className="font-display text-xl">{row.name}</DialogTitle>
        <DialogDescription>{dialog.summary}</DialogDescription>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{t('targets')}</span>
        <span className={cn('font-semibold', tooMany ? 'text-destructive' : 'text-buff-foreground')}>
          {t('targetCount', { count: selected.length, maximum })}
        </span>
      </div>
      <div role="group" aria-label={t('targets')} className="grid grid-cols-3 gap-2">
        {targets.map((target) => (
          <TargetTile
            key={target.id}
            target={target}
            pressed={selected.includes(target.id)}
            onToggle={() => toggle(target.id)}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {options.map((option) => (
          <SlotButton
            key={option.poolId ?? 'none'}
            option={option}
            pressed={option.poolId === chosen?.poolId}
            onChoose={() => setChosen(option)}
          />
        ))}
        <span className="ml-auto">
          <ChangeButton
            characterId={characterId}
            request={{
              kind: 'state',
              change: {
                kind: 'castSpell',
                spellId: row.spellId,
                poolId: chosen?.poolId ?? null,
                targetIds: selected,
              },
            }}
            disabled={chosen === undefined || tooMany}
            onDone={props.onDone}
            className="min-h-11 rounded-xl bg-primary px-5 font-semibold text-primary-foreground hover:bg-buff-foreground"
          >
            {t('cast')}
          </ChangeButton>
        </span>
      </div>
      {endsConcentration(row, props.concentratingOn) && (
        <p className="text-xs text-buff-foreground">{t('endsConcentration', { name: props.concentratingOn ?? '' })}</p>
      )}
    </>
  );
}

function optionsOf(row: SpellRowModel, t: (key: string) => string): readonly CastOption[] {
  return row.castsWithoutSlot
    ? [
        ...row.castOptions,
        { poolId: null, label: t(row.ritual ? 'asRitual' : 'withoutSlot'), remaining: null, slotLevel: null },
      ]
    : row.castOptions;
}

/** Ist der eigene Charakter das einzige Ziel, ist er gleich gewählt. */
function initialTargets(targets: readonly CastTarget[]): readonly string[] {
  return targets.length === 1 ? targets.map(({ id }) => id) : [];
}

function TargetTile(props: { readonly target: CastTarget; readonly pressed: boolean; readonly onToggle: () => void }) {
  const { target, pressed } = props;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={!target.selectable}
      onClick={props.onToggle}
      className={cn(
        'flex flex-col items-center gap-1 rounded-xl border p-2.5 text-sm enabled:hover:border-primary disabled:cursor-not-allowed disabled:opacity-60',
        pressed && 'border-primary bg-secondary font-semibold text-buff-foreground',
      )}
    >
      <span className="size-11 rounded-full p-[3px]" style={{ background: target.ring }}>
        <span className="flex size-full items-center justify-center rounded-full bg-background text-xs font-semibold text-buff-foreground">
          {target.initials}
        </span>
      </span>
      {target.name}
      {target.hitPoints !== null && (
        <span className="text-xs font-normal text-muted-foreground">{target.hitPoints}</span>
      )}
    </button>
  );
}

function SlotButton(props: { readonly option: CastOption; readonly pressed: boolean; readonly onChoose: () => void }) {
  const t = useTranslations('characters.spells');
  const { option, pressed } = props;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={option.remaining === 0}
      onClick={props.onChoose}
      className={cn(
        'min-h-11 rounded-[10px] border px-3 text-sm hover:border-primary disabled:cursor-not-allowed disabled:opacity-50',
        pressed && 'border-primary bg-secondary font-semibold text-buff-foreground',
      )}
    >
      {option.label}
      {option.remaining !== null && (
        <span className="ml-1.5 text-xs font-normal text-muted-foreground">
          · {t('free', { count: option.remaining })}
        </span>
      )}
    </button>
  );
}
