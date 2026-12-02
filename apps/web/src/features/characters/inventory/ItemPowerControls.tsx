'use client';

import type { InventoryEntryId } from '@dnd/domain';
import { Check, ChevronDown } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Pips } from '../sheet/Pips';
import { useSheetEditable } from '../sheet/SheetAccess';
import { CastDialog, OpenedCastDialog } from '../spells/CastDialog';
import { parseAmount } from '../hitPoints/numberInput';
import { changeStateAction } from '../spells/actions';
import { ChangeButton } from '../spells/ChangeButton';
import { itemUseOf } from '../spells/castOptions';
import type { CastTarget } from '../spells/spellsPresenter';
import { changeInventoryAction } from './actions';
import type { ItemPowerModel, ItemToggleModel } from './itemPowersPresenter';

export interface PowerTargets {
  readonly characterId: string;
  readonly targets: readonly CastTarget[];
  readonly concentratingOn: string | null;
}

const TRIGGER =
  'min-h-9 rounded-lg border border-primary px-3 text-sm font-medium text-buff-foreground hover:bg-secondary';

/** Eine Eigenschaft in einer Zeile: was sie tut und kostet, ihr eigener Vorrat und der Knopf */
export function ItemPowerRow(props: PowerTargets & { readonly power: ItemPowerModel }) {
  const { power } = props;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span>
        {power.spellHref === null ? (
          <span className="text-heading">{power.label}</span>
        ) : (
          <Link href={power.spellHref as Route} className="text-buff-foreground hover:underline">
            {power.label}
          </Link>
        )}
        {power.details.length > 0 && (
          <span className="text-sm text-muted-foreground"> · {power.details.join(' · ')}</span>
        )}
      </span>
      <span className="flex items-center gap-3">
        {power.uses !== null && (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Pips remaining={power.uses.remaining} maximum={power.uses.maximum} />
            {power.uses.recharge}
          </span>
        )}
        <ItemPowerButton {...props} />
      </span>
    </div>
  );
}

/** Mit Zielen, Betrag oder Wahl öffnet sich der Dialog; sonst benutzt ein Klick die Eigenschaft gleich. */
export function ItemPowerButton(props: PowerTargets & { readonly power: ItemPowerModel }) {
  const { power, characterId } = props;
  const { entry } = power;
  const editable = useSheetEditable();
  if (!editable || entry.target.kind !== 'item') {
    return null;
  }
  const blocked = power.blocked ?? undefined;
  if (power.dialog !== null) {
    return (
      <CastDialog
        characterId={characterId}
        entry={entry}
        dialog={power.dialog}
        targets={props.targets}
        concentratingOn={props.concentratingOn}
        triggerLabel={power.trigger}
        disabled={blocked !== undefined}
        title={blocked}
      />
    );
  }
  return (
    <ChangeButton
      characterId={characterId}
      request={{ kind: 'state', change: itemUseOf(entry.target, entry.options[0]) }}
      disabled={blocked !== undefined}
      title={blocked}
      className={TRIGGER}
    >
      {power.trigger}
    </ChangeButton>
  );
}

/** Mehrere Eigenschaften in den Favoriten: ein Menü; die gewählte öffnet ihren Dialog oder wirkt gleich. */
export function ItemPowerMenu(
  props: PowerTargets & { readonly label: string; readonly powers: readonly ItemPowerModel[] },
) {
  const [opened, setOpened] = useState<ItemPowerModel | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const editable = useSheetEditable();
  if (!editable) {
    return null;
  }
  const choose = (power: ItemPowerModel) => {
    const { target, options } = power.entry;
    if (power.dialog !== null || target.kind !== 'item') {
      setOpened(power);
      return;
    }
    startTransition(async () => {
      const state = await changeStateAction(props.characterId, itemUseOf(target, options[0]));
      setError(state.status === 'error' ? state.message : null);
    });
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger disabled={pending} className={cn(TRIGGER, 'inline-flex items-center gap-1')}>
          {props.label}
          <ChevronDown aria-hidden className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {props.powers.map((power) => (
            <DropdownMenuItem key={power.name} disabled={power.blocked !== null} onSelect={() => choose(power)}>
              {[power.name, ...power.details].join(' · ')}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {opened?.dialog != null && (
        <OpenedCastDialog
          characterId={props.characterId}
          entry={opened.entry}
          dialog={opened.dialog}
          targets={props.targets}
          concentratingOn={props.concentratingOn}
          triggerLabel={opened.trigger}
          open
          onOpenChange={(open) => setOpened(open ? opened : null)}
        />
      )}
      {error !== null && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </>
  );
}

/** Ein Schalter wie bei Merkmalen; an ist er auch als Zeichen am Bild zu sehen. */
export function ItemToggleButton(props: {
  readonly characterId: string;
  readonly entryId: string;
  readonly name: string;
  readonly toggle: ItemToggleModel;
}) {
  const t = useTranslations('characters.features');
  const tInventory = useTranslations('characters.inventory');
  const { toggle } = props;
  return (
    <ChangeButton
      characterId={props.characterId}
      request={{
        kind: 'state',
        change: { kind: 'toggleItem', entryId: props.entryId as InventoryEntryId, toggleIndex: toggle.index },
      }}
      pressed={toggle.on}
      disabled={toggle.blocked}
      title={toggle.blocked ? tInventory('blocked.notInEffect') : undefined}
      label={t('toggle', { name: props.name })}
      className={cn(
        'inline-flex min-h-11 items-center gap-2.5 rounded-xl px-2 hover:bg-secondary',
        toggle.on ? 'font-semibold text-buff-foreground' : 'text-muted-foreground',
      )}
    >
      {t(toggle.on ? 'on' : 'off')}
      <span
        aria-hidden
        className={cn(
          'flex size-5.5 items-center justify-center rounded border',
          toggle.on && 'border-primary bg-primary text-primary-foreground',
        )}
      >
        {toggle.on && <Check className="size-4" />}
      </span>
    </ChangeButton>
  );
}

/** Aufladen um einen eingetippten Betrag; mehr, als Platz ist, kommt nicht dazu. */
export function ChargeGainForm(props: {
  readonly characterId: string;
  readonly entryId: string;
  readonly name: string;
}) {
  const t = useTranslations('characters.inventory');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const value = parseAmount(amount);
  const gain = () =>
    startTransition(async () => {
      if (value === null) {
        return;
      }
      const state = await changeInventoryAction(props.characterId, {
        kind: 'useCharges',
        entryId: props.entryId as InventoryEntryId,
        delta: -value,
      });
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        setAmount('');
      }
    });
  return (
    <form
      className="flex flex-wrap items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        gain();
      }}
    >
      <input
        inputMode="numeric"
        autoComplete="off"
        aria-label={t('gainAmount', { name: props.name })}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        className="h-9 w-20 rounded-lg border border-input bg-background px-2 text-center font-semibold text-heading tabular-nums focus-visible:border-primary focus-visible:outline-none"
      />
      <button type="submit" disabled={value === null || pending} className={cn(TRIGGER, 'disabled:opacity-50')}>
        {t('gainEntered')}
      </button>
      {error !== null && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </form>
  );
}
