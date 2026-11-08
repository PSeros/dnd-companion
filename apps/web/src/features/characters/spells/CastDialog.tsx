'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { HealingField, SlotButton, SummonFields, TargetPicker } from './CastDialogFields';
import { ChangeButton } from './ChangeButton';
import {
  castBlocked,
  castChangeOf,
  type CastDialogModel,
  type CastEntryModel,
  type CastTarget,
  endsConcentration,
  initialTargetIds,
  maximumTargetsOf,
} from './spellsPresenter';

interface CastDialogProps {
  readonly characterId: string;
  readonly entry: CastEntryModel;
  readonly dialog: CastDialogModel;
  readonly targets: readonly CastTarget[];
  readonly concentratingOn: string | null;
  /** Standard: „Wirken“; Merkmale werden ausgelöst */
  readonly triggerLabel?: string;
  readonly disabled?: boolean;
}

/** Zauber mit Wirkung: erst Ziele, Betrag oder Wesen und den Platz wählen, dann wirken */
export function CastDialog(props: CastDialogProps) {
  const t = useTranslations('characters.spells');
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        disabled={props.disabled}
        className="min-h-9 rounded-lg border border-primary px-3 text-sm font-medium text-buff-foreground hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {props.triggerLabel ?? t('cast')}
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] flex-col gap-3.5 overflow-y-auto border-buff-border sm:max-w-xl">
        <CastForm {...props} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

/** Lebt nur, solange der Dialog offen ist: Beim nächsten Öffnen beginnt die Auswahl neu. */
function CastForm(props: CastDialogProps & { readonly onDone: () => void }) {
  const t = useTranslations('characters.spells');
  const { entry, dialog, targets, characterId } = props;
  const { options } = entry;
  const [option, setOption] = useState(options.find(({ remaining }) => remaining !== 0));
  const [targetIds, setTargetIds] = useState(initialTargetIds(dialog, targets));
  const [healing, setHealing] = useState(dialog.healing?.prefill?.toString() ?? '');
  const [creatureId, setCreatureId] = useState<string | null>(null);
  const [count, setCount] = useState('1');
  const choice = { option, targetIds, healing, creatureId, count };
  const toggle = (id: string) =>
    setTargetIds(targetIds.includes(id) ? targetIds.filter((other) => other !== id) : [...targetIds, id]);
  return (
    <>
      <div className="pr-8">
        <DialogTitle className="font-display text-xl">{entry.name}</DialogTitle>
        <DialogDescription>{dialog.summary}</DialogDescription>
      </div>
      {dialog.targets !== null && (
        <TargetPicker
          targets={targets}
          selected={targetIds}
          maximum={maximumTargetsOf(dialog, entry.level, option)}
          onToggle={toggle}
        />
      )}
      {dialog.healing !== null && <HealingField value={healing} onChange={setHealing} />}
      {dialog.summon !== null && (
        <SummonFields
          summon={dialog.summon}
          creatureId={creatureId}
          onSelect={setCreatureId}
          count={count}
          onCount={setCount}
        />
      )}
      <div className="flex flex-wrap items-center gap-2">
        {options.map((candidate) => (
          <SlotButton
            key={candidate.poolId ?? 'none'}
            option={candidate}
            pressed={candidate.poolId === option?.poolId}
            onChoose={() => setOption(candidate)}
          />
        ))}
        <span className="ml-auto">
          <ChangeButton
            characterId={characterId}
            request={{ kind: 'state', change: castChangeOf(entry, dialog, choice) }}
            disabled={castBlocked(dialog, entry, choice)}
            onDone={props.onDone}
            className="min-h-11 rounded-xl bg-primary px-5 font-semibold text-primary-foreground hover:bg-buff-foreground"
          >
            {props.triggerLabel ?? t('cast')}
          </ChangeButton>
        </span>
      </div>
      {endsConcentration(entry, props.concentratingOn) && (
        <p className="text-xs text-buff-foreground">{t('endsConcentration', { name: props.concentratingOn ?? '' })}</p>
      )}
    </>
  );
}
