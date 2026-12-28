'use client';

import { matchesSearch } from '@dnd/domain';
import { Heart, Shield, ShieldPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { MovementSpeeds } from '../../compendium/components/MovementSpeeds';
import type { FormTileModel } from '../wildShape/wildShapePresenter';
import { type CastOption, isOptionAvailable } from './castOptions';
import { type CastTarget, isUnlimited } from './spellsPresenter';
import type { SummonTileModel } from './summonPresenter';

const CHOSEN = 'border-primary bg-secondary font-semibold text-buff-foreground';

export function TargetPicker(props: {
  readonly targets: readonly CastTarget[];
  readonly selected: readonly string[];
  readonly maximum: number;
  readonly onToggle: (id: string) => void;
}) {
  const t = useTranslations('characters.spells');
  const { selected, maximum } = props;
  return (
    <>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{t('targets')}</span>
        <span className={cn('font-semibold', selected.length > maximum ? 'text-destructive' : 'text-buff-foreground')}>
          {isUnlimited(maximum)
            ? t('targetCountUnlimited', { count: selected.length })
            : t('targetCount', { count: selected.length, maximum })}
        </span>
      </div>
      <div role="group" aria-label={t('targets')} className="grid grid-cols-3 gap-2">
        {props.targets.map((target) => (
          <TargetTile
            key={target.id}
            target={target}
            pressed={selected.includes(target.id)}
            onToggle={() => props.onToggle(target.id)}
          />
        ))}
      </div>
    </>
  );
}

function TargetTile(props: { readonly target: CastTarget; readonly pressed: boolean; readonly onToggle: () => void }) {
  const { target, pressed } = props;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={props.onToggle}
      className={cn(
        'flex flex-col items-center gap-1 rounded-xl border p-2.5 text-sm hover:border-primary',
        target.dashed && 'border-dashed border-buff-border',
        pressed && CHOSEN,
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

interface AmountFieldProps {
  /** „3W8 + 4“: was zu würfeln ist; null, wenn der Eintrag es nicht nennt */
  readonly roll: string | null;
  readonly value: string;
  readonly onChange: (value: string) => void;
}

/** Der Betrag wird am Tisch gewürfelt und nur eingetippt. */
export function HealingField(props: AmountFieldProps) {
  const t = useTranslations('characters.spells');
  return (
    <label className="flex items-center gap-2 text-sm text-muted-foreground">
      <Heart aria-hidden className="size-4 shrink-0 text-destructive" />
      <span className="sr-only">{t('amount')}</span>
      <RollHint roll={props.roll} />
      <Input
        inputMode="numeric"
        value={props.value}
        onChange={(event) => props.onChange(event.target.value)}
        placeholder={t('amount')}
      />
    </label>
  );
}

/** Ein Vorrat, den der Wirkende auf die gewählten Ziele verteilt: je Ziel ein Feld */
export function HealingSharesField(props: {
  readonly targets: readonly CastTarget[];
  readonly total: number;
  readonly spent: number;
  /** Kommt bei jedem Ziel zum Anteil dazu und zählt nicht zum Vorrat (Jünger des Lebens) */
  readonly bonus: number;
  readonly shares: Readonly<Record<string, string>>;
  readonly onChange: (id: string, value: string) => void;
}) {
  const t = useTranslations('characters.spells');
  const { spent, total } = props;
  return (
    <>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{t('shared')}</span>
        <span className={cn('font-semibold', spent > total ? 'text-destructive' : 'text-buff-foreground')}>
          {t('sharedCount', { spent, total })}
        </span>
      </div>
      {props.targets.map((target) => (
        <HealingShareRow
          key={target.id}
          name={target.name}
          bonus={props.bonus}
          value={props.shares[target.id] ?? ''}
          onChange={(value) => props.onChange(target.id, value)}
        />
      ))}
    </>
  );
}

function HealingShareRow(props: {
  readonly name: string;
  readonly bonus: number;
  readonly value: string;
  readonly onChange: (value: string) => void;
}) {
  const t = useTranslations('characters.spells');
  return (
    <label className="flex items-center gap-2 text-sm text-heading">
      <Heart aria-hidden className="size-4 shrink-0 text-destructive" />
      <span className="min-w-0 flex-1 truncate">{props.name}</span>
      <Input
        inputMode="numeric"
        value={props.value}
        onChange={(event) => props.onChange(event.target.value)}
        placeholder={t('amount')}
        className="w-24"
      />
      {props.bonus > 0 && <strong className="shrink-0 text-buff-foreground">+ {props.bonus}</strong>}
    </label>
  );
}

/** Temporäre TP, am Tisch gewürfelt */
export function TemporaryHitPointsField(props: AmountFieldProps) {
  const t = useTranslations('characters.spells');
  return (
    <label className="flex items-center gap-2 text-sm text-muted-foreground">
      <ShieldPlus aria-hidden className="size-4 shrink-0 text-buff-foreground" />
      <span className="sr-only">{t('temporaryAmount')}</span>
      <RollHint roll={props.roll} />
      <Input
        inputMode="numeric"
        value={props.value}
        onChange={(event) => props.onChange(event.target.value)}
        placeholder={t('temporaryAmount')}
      />
    </label>
  );
}

function RollHint({ roll }: { readonly roll: string | null }) {
  return roll === null ? null : <strong className="shrink-0 text-base whitespace-nowrap text-heading">{roll}</strong>;
}

/** Genau eine Möglichkeit wählen: Variante einer Wirkung oder der Zustand, der enden soll */
export function ChoicePicker<Key extends string>(props: {
  readonly label: string;
  readonly options: readonly { readonly key: Key; readonly name: string }[];
  readonly selected: Key | null;
  readonly onChoose: (key: Key) => void;
}) {
  return (
    <>
      <p className="text-xs text-muted-foreground">{props.label}</p>
      <div role="group" aria-label={props.label} className="flex flex-wrap gap-1.5">
        {props.options.map((option) => (
          <button
            key={option.key}
            type="button"
            aria-pressed={option.key === props.selected}
            onClick={() => props.onChoose(option.key)}
            className={cn(
              'min-h-9 rounded-[10px] border px-3 text-sm hover:border-primary',
              option.key === props.selected && CHOSEN,
            )}
          >
            {option.name}
          </button>
        ))}
      </div>
    </>
  );
}

/** Ab so vielen Kreaturen hilft ein Suchfeld (Tiere beschwören bietet Dutzende). */
const SEARCH_FROM = 9;

/**
 * Kreatur wählen; ein Anzahlfeld gibt es nur, wenn mehr als ein Wesen kommen darf. `creatures` sind schon die, die der
 * gewählte Platz rufen kann.
 */
export function SummonFields(props: {
  readonly creatures: readonly SummonTileModel[];
  readonly maximum: number;
  readonly creatureId: string | null;
  readonly onSelect: (id: string) => void;
  readonly count: string;
  readonly onCount: (value: string) => void;
}) {
  const t = useTranslations('characters.spells');
  const [query, setQuery] = useState('');
  const shown = props.creatures.filter(
    (creature) => creature.id === props.creatureId || matchesSearch(creature.name, query),
  );
  return (
    <>
      <p className="text-xs text-muted-foreground">{t('creatures')}</p>
      {props.creatures.length >= SEARCH_FROM && (
        <Input
          type="search"
          value={query}
          aria-label={t('creatureSearch')}
          placeholder={t('creatureSearch')}
          onChange={(event) => setQuery(event.target.value)}
        />
      )}
      <div role="group" aria-label={t('creatures')} className="grid max-h-72 gap-1.5 overflow-y-auto sm:grid-cols-2">
        {shown.map((creature) => (
          <CreatureTile
            key={creature.id}
            creature={creature}
            pressed={creature.id === props.creatureId}
            onSelect={() => props.onSelect(creature.id)}
          />
        ))}
      </div>
      {props.maximum > 1 && <CountField value={props.count} maximum={props.maximum} onChange={props.onCount} />}
    </>
  );
}

function CreatureTile(props: {
  readonly creature: FormTileModel;
  readonly pressed: boolean;
  readonly onSelect: () => void;
}) {
  const { creature, pressed } = props;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={props.onSelect}
      className={cn('rounded-xl border px-2.5 py-2 text-left text-sm hover:border-primary', pressed && CHOSEN)}
    >
      <span className="flex justify-between gap-1.5">
        <span className="font-semibold text-heading">{creature.name}</span>
        <span className="text-xs font-normal text-buff-foreground">{creature.challenge}</span>
      </span>
      <span className="mt-0.5 flex flex-wrap items-center gap-x-2.5 text-xs font-normal text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Shield aria-hidden className="size-3 text-buff-foreground" />
          {creature.armorClass}
        </span>
        <span className="inline-flex items-center gap-1">
          <Heart aria-hidden className="size-3 text-destructive" />
          {creature.hitPoints}
        </span>
        <MovementSpeeds speeds={creature.speeds} />
      </span>
    </button>
  );
}

function CountField(props: {
  readonly value: string;
  readonly maximum: number;
  readonly onChange: (value: string) => void;
}) {
  const t = useTranslations('characters.spells');
  return (
    <label className="flex items-center gap-2 text-sm text-muted-foreground">
      {t('creatureCountMax', { maximum: props.maximum })}
      <Input
        inputMode="numeric"
        value={props.value}
        onChange={(event) => props.onChange(event.target.value)}
        className="w-20"
      />
    </label>
  );
}

export function SlotButton(props: {
  readonly option: CastOption;
  readonly pressed: boolean;
  readonly onChoose: () => void;
}) {
  const t = useTranslations('characters.spells');
  const { option, pressed } = props;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={!isOptionAvailable(option)}
      onClick={props.onChoose}
      className={cn(
        'min-h-11 rounded-[10px] border px-3 text-sm hover:border-primary disabled:cursor-not-allowed disabled:opacity-50',
        pressed && CHOSEN,
      )}
    >
      {option.label}
      {option.remaining !== null && (
        <span className="ml-1.5 text-xs font-normal text-muted-foreground">
          · {t('free', { count: option.remaining })}
        </span>
      )}
      {option.charges !== undefined && option.slotLevel !== null && (
        <span className="ml-1.5 text-xs font-normal text-muted-foreground">
          · {t('chargeCost', { count: option.charges.cost })}
        </span>
      )}
    </button>
  );
}

/** Über den Graden eines Gegenstands: wie viele Ladungen er noch hat */
export function ChargesLeft({ count }: { readonly count: number }) {
  const t = useTranslations('characters.spells');
  return (
    <div className="flex justify-between text-xs text-muted-foreground">
      <span>{t('charges')}</span>
      <span>
        {t.rich('chargesLeft', {
          count,
          strong: (chunks) => <strong className="text-buff-foreground">{chunks}</strong>,
        })}
      </span>
    </div>
  );
}
