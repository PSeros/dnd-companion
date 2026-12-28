'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { LiveWatch } from '../../combat/live/LiveWatch';
import { useJson } from '../../shared/useJson';
import {
  ChargesLeft,
  ChoicePicker,
  HealingField,
  HealingSharesField,
  SlotButton,
  SummonFields,
  TargetPicker,
  TemporaryHitPointsField,
} from './CastDialogFields';
import { type CastOption, isOptionAvailable, optionKey } from './castOptions';
import { ChangeButton } from './ChangeButton';
import {
  castBlocked,
  castChangeOf,
  type CastDialogModel,
  type CastEntryModel,
  type CastTarget,
  type CastTargets,
  endsConcentration,
  healingPrefillOf,
  initialTargetIds,
  maximumTargetsOf,
  needsComrades,
  reachableTargets,
} from './spellsPresenter';
import { sharedBonusOf, sharedOut } from './healingChoice';
import { type DialogRoll, healingCastOf, rollText } from './rollPresenter';
import { summonableCreatures, summonMaximumOf } from './summonPresenter';
import type { StateChange } from '@dnd/application';
import type { EffectCondition } from '@dnd/domain';

interface CastFormProps {
  readonly characterId: string;
  readonly entry: CastEntryModel;
  readonly dialog: CastDialogModel;
  readonly targets: CastTargets;
  readonly concentratingOn: string | null;
  /** Standard: „Wirken“; Merkmale werden ausgelöst, Tränke getrunken */
  readonly triggerLabel?: string;
}

interface CastDialogProps extends CastFormProps {
  readonly disabled?: boolean;
  /** Warum der Knopf gesperrt ist */
  readonly title?: string;
}

/** Zauber mit Wirkung: erst Ziele, Betrag oder Wesen und den Platz wählen, dann wirken */
export function CastDialog(props: CastDialogProps) {
  const t = useTranslations('characters.spells');
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        disabled={props.disabled}
        title={props.title}
        className="min-h-9 rounded-lg border border-primary px-3 text-sm font-medium text-buff-foreground hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {props.triggerLabel ?? t('cast')}
      </DialogTrigger>
      <CastDialogContent {...props} onDone={() => setOpen(false)} />
    </Dialog>
  );
}

/** Ohne eigenen Knopf: Wer den Dialog öffnet, hält `open` selbst (das Menü in den Favoriten). */
export function OpenedCastDialog(
  props: CastFormProps & { readonly open: boolean; readonly onOpenChange: (open: boolean) => void },
) {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <CastDialogContent {...props} onDone={() => props.onOpenChange(false)} />
    </Dialog>
  );
}

interface CastContentProps extends CastFormProps {
  readonly onDone: () => void;
}

function CastDialogContent(props: CastContentProps) {
  const { entry, dialog, targets } = props;
  return (
    <DialogContent className="flex max-h-[90vh] flex-col gap-3.5 overflow-y-auto border-buff-border sm:max-w-xl">
      <div className="pr-8">
        <DialogTitle className="font-display text-xl">{entry.name}</DialogTitle>
        <DialogDescription>{dialog.summary}</DialogDescription>
      </div>
      {needsComrades(dialog, targets) ? (
        <CastFormWithComrades {...props} />
      ) : (
        <CastForm {...props} candidates={targets.own} />
      )}
    </DialogContent>
  );
}

/** Zeigt die TP der Kameraden: Ändert sich einer, lädt die Seite neu und mit den eigenen Zielen auch sie. */
function CastFormWithComrades(props: CastContentProps) {
  return (
    <>
      <LiveWatch interests={['heroes']} />
      <ComradesCastForm {...props} />
    </>
  );
}

function ComradesCastForm(props: CastContentProps) {
  const t = useTranslations('characters.spells');
  const { characterId, targets } = props;
  const comrades = useJson<readonly CastTarget[]>(`/api/characters/${characterId}/comrades`, targets.own);
  switch (comrades.status) {
    case 'loading':
      return <Skeleton role="status" aria-label={t('targetsLoading')} className="h-28 rounded-xl" />;
    case 'failed':
      return (
        <p role="alert" className="text-sm text-destructive">
          {t('targetsFailed')}
        </p>
      );
    case 'loaded':
      return <CastForm {...props} candidates={[...targets.own, ...comrades.data]} />;
  }
}

/** Lebt nur, solange der Dialog offen ist: Beim nächsten Öffnen beginnt die Auswahl neu. */
function CastForm(props: CastContentProps & { readonly candidates: readonly CastTarget[] }) {
  const t = useTranslations('characters.spells');
  const tRoot = useTranslations();
  const { entry, dialog, characterId } = props;
  const { options } = entry;
  const targets = reachableTargets(dialog, { targets: props.candidates, characterId });
  const [option, setOption] = useState(options.find(isOptionAvailable));
  const [targetIds, setTargetIds] = useState(initialTargetIds(dialog, targets));
  const [healing, setHealing] = useState(healingPrefillOf(dialog, entry.level, option));
  const [healingShares, setHealingShares] = useState<Readonly<Record<string, string>>>({});
  const [temporaryHitPoints, setTemporaryHitPoints] = useState('');
  const [creatureId, setCreatureId] = useState<string | null>(null);
  const [count, setCount] = useState('1');
  const [variant, setVariant] = useState<string | null>(null);
  const [condition, setCondition] = useState<EffectCondition | null>(null);
  const choice = {
    option,
    targetIds,
    healing,
    healingShares,
    temporaryHitPoints,
    creatureId,
    count,
    variant,
    condition,
  };
  const rollOf = (roll: DialogRoll | undefined) =>
    roll === undefined ? null : rollText(roll, { level: entry.level, option, t: tRoot });
  const toggle = (id: string) =>
    setTargetIds(targetIds.includes(id) ? targetIds.filter((other) => other !== id) : [...targetIds, id]);
  const chooseSlot = (candidate: CastOption) => {
    setOption(candidate);
    if (dialog.healing?.prefill != null) {
      setHealing(healingPrefillOf(dialog, entry.level, candidate));
    }
  };
  return (
    <>
      {dialog.targets !== null && (
        <TargetPicker
          targets={targets}
          selected={targetIds}
          maximum={maximumTargetsOf(dialog, entry.level, option)}
          onToggle={toggle}
        />
      )}
      {dialog.variants.length > 0 && (
        <ChoicePicker
          label={t('variant')}
          options={dialog.variants.map((name) => ({ key: name, name }))}
          selected={variant}
          onChoose={setVariant}
        />
      )}
      {dialog.conditionChoices.length > 0 && (
        <ChoicePicker
          label={t('conditionToEnd')}
          options={dialog.conditionChoices.map(({ condition: key, name }) => ({ key, name }))}
          selected={condition}
          onChoose={setCondition}
        />
      )}
      {dialog.healing?.sharedTotal !== undefined && (
        <HealingSharesField
          targets={targets.filter(({ id }) => targetIds.includes(id))}
          total={dialog.healing.sharedTotal}
          spent={sharedOut(choice)}
          bonus={sharedBonusOf(dialog.healing, healingCastOf(entry.level, option))}
          shares={healingShares}
          onChange={(id, value) => setHealingShares({ ...healingShares, [id]: value })}
        />
      )}
      {dialog.healing !== null && dialog.healing.sharedTotal === undefined && (
        <HealingField roll={rollOf(dialog.healing.roll)} value={healing} onChange={setHealing} />
      )}
      {dialog.enteredTemporaryHitPoints && (
        <TemporaryHitPointsField
          roll={rollOf(dialog.temporaryHitPointsRoll)}
          value={temporaryHitPoints}
          onChange={setTemporaryHitPoints}
        />
      )}
      {dialog.summon !== null && (
        <SummonFields
          creatures={summonableCreatures(dialog.summon, { level: entry.level, option })}
          maximum={summonMaximumOf(dialog.summon, { level: entry.level, option, creatureId })}
          creatureId={creatureId}
          onSelect={(id) => setCreatureId(id === creatureId && dialog.summon?.action.optional === true ? null : id)}
          count={count}
          onCount={setCount}
        />
      )}
      <CastFooter
        {...props}
        option={option}
        onChoose={chooseSlot}
        change={castChangeOf(entry, dialog, choice)}
        blocked={castBlocked(dialog, entry, choice)}
      />
    </>
  );
}

/** Platz bzw. Grad wählen, wirken; darunter, ob das eine andere Konzentration beendet */
function CastFooter(
  props: CastContentProps & {
    readonly option: CastOption | undefined;
    readonly onChoose: (option: CastOption) => void;
    readonly change: StateChange;
    readonly blocked: boolean;
  },
) {
  const t = useTranslations('characters.spells');
  const { entry, option } = props;
  const chosen = option === undefined ? null : optionKey(option);
  return (
    <>
      {entry.chargesLeft !== undefined && entry.options.length > 0 && <ChargesLeft count={entry.chargesLeft} />}
      <div className="flex flex-wrap items-center gap-2">
        {entry.options.map((candidate) => (
          <SlotButton
            key={optionKey(candidate)}
            option={candidate}
            pressed={optionKey(candidate) === chosen}
            onChoose={() => props.onChoose(candidate)}
          />
        ))}
        <span className="ml-auto">
          <ChangeButton
            characterId={props.characterId}
            request={{ kind: 'state', change: props.change }}
            disabled={props.blocked}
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
