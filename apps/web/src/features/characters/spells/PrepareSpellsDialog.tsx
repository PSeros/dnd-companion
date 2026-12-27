'use client';

import {
  type Edition,
  matchesSearch,
  type SpellcastingClass,
  type SpellPreparationMode,
  type SpellTally,
} from '@dnd/domain';
import { BookOpen, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useOptimistic, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { SpellFlags } from '../../compendium/components/SpellFlags';
import { type Loaded, useJson } from '../../shared/useJson';
import { changeSpellsAction } from './actions';

/** Ein Zauber der Regelversion, aus dem gewählt werden kann */
export interface SpellOption {
  readonly id: string;
  readonly name: string;
  readonly level: number;
  readonly classes: readonly SpellcastingClass[];
  readonly ritual: boolean;
  readonly concentration: boolean;
}

export interface PrepareClass {
  readonly className: string;
  readonly mode: SpellPreparationMode | null;
  /** null bei eigenen Klassen: Dann steht jeder Zauber zur Wahl. */
  readonly spellList: SpellcastingClass | null;
  readonly maxSpellLevel: number;
  readonly cantrips: SpellTally;
  readonly spells: SpellTally;
  readonly entries: readonly {
    readonly spellId: string;
    readonly level: number;
    readonly alwaysPrepared: boolean;
    /** Ein Merkmal hält ihn vorbereitet: nicht abwählbar */
    readonly locked: boolean;
  }[];
}

/**
 * Bekannte Zauber wählen, vorbereiten oder ins Zauberbuch schreiben – je nach Klasse. Jeder Haken gilt sofort,
 * der Dialog bleibt offen. Die Zauber der Regelversion lädt er erst beim Öffnen.
 */
export function PrepareSpellsDialog(props: {
  readonly characterId: string;
  readonly edition: Edition;
  readonly classes: readonly PrepareClass[];
  /** Zauber des Charakters, die im Kompendium fehlen; sie bleiben abwählbar. */
  readonly missing: readonly SpellOption[];
}) {
  const t = useTranslations('characters.spells.dialog');
  const [open, setOpen] = useState(false);
  const spells = useJson<readonly SpellOption[]>(open ? `/api/spells?edition=${props.edition}` : null);
  const [className, setClassName] = useState(props.classes[0]?.className ?? '');
  const current = props.classes.find((candidate) => candidate.className === className) ?? props.classes[0];
  if (current === undefined) {
    return null;
  }
  const title = t(`open.${current.mode ?? 'custom'}`);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-buff-border text-buff-foreground">
          <BookOpen aria-hidden />
          {title}
        </Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="flex max-h-[90vh] flex-col gap-3 sm:max-w-2xl">
        <DialogTitle className="font-display text-xl">{title}</DialogTitle>
        {props.classes.length > 1 && (
          <Tabs
            label={t('class')}
            tabs={props.classes.map((candidate) => ({ key: candidate.className, label: candidate.className }))}
            current={current.className}
            onSelect={setClassName}
          />
        )}
        <ClassSpells
          key={current.className}
          characterId={props.characterId}
          spellClass={current}
          spells={spells}
          missing={props.missing}
        />
        <DialogClose asChild>
          <Button className="self-end">{t('done')}</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function ClassSpells(props: {
  readonly characterId: string;
  readonly spellClass: PrepareClass;
  readonly spells: Loaded<readonly SpellOption[]>;
  readonly missing: readonly SpellOption[];
}) {
  const t = useTranslations('characters.spells');
  const { spellClass, spells } = props;
  const levels = gradesOf(spellClass);
  const [level, setLevel] = useState(levels[0] ?? 0);
  const [query, setQuery] = useState('');
  const [allClasses, setAllClasses] = useState(spellClass.spellList === null);
  const chosen = new Map(spellClass.entries.map((entry) => [entry.spellId, entry]));
  const spellList = allClasses ? null : spellClass.spellList;
  const options = selectable(spells, props.missing).filter((option) =>
    offered(option, { level, spellList: chosen.has(option.id) ? null : spellList, query }),
  );
  const counter = counterOf(spellClass, level);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Tabs
          label={t('dialog.grades')}
          tabs={levels.map((key) => ({
            key: String(key),
            label: key === 0 ? t('cantrips') : t('grade', { level: key }),
          }))}
          current={String(level)}
          onSelect={(key) => setLevel(Number(key))}
        />
        <span
          className={cn(
            'ml-auto rounded-full border px-3 py-1 text-sm font-semibold tabular-nums',
            counter.full
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-buff-border text-buff-foreground',
          )}
        >
          {counter.inBook === null ? counter.text : t('dialog.inBook', { count: counter.inBook })}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Input
          type="search"
          aria-label={t('dialog.search')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('searchPlaceholder')}
          className="min-w-48 flex-1"
        />
        {spellClass.spellList !== null && (
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={allClasses}
              onChange={(event) => setAllClasses(event.target.checked)}
              className="size-4 accent-primary"
            />
            {t('dialog.allClasses')}
          </label>
        )}
      </div>
      <LoadStatus status={spells.status} />
      <ul className="grid min-h-0 flex-1 content-start gap-1.5 overflow-y-auto sm:grid-cols-2">
        {spells.status === 'loaded' && options.length === 0 && (
          <li className="text-sm text-muted-foreground">{t('dialog.empty')}</li>
        )}
        {options.map((option) => (
          <OptionRow
            key={option.id}
            characterId={props.characterId}
            className={spellClass.className}
            option={option}
            entry={chosen.get(option.id) ?? null}
            full={counter.full}
          />
        ))}
      </ul>
    </div>
  );
}

function LoadStatus({ status }: { readonly status: Loaded<unknown>['status'] }) {
  const t = useTranslations('characters.spells.dialog');
  switch (status) {
    case 'loading':
      return <Skeleton aria-label={t('loading')} className="h-60 rounded-xl" />;
    case 'failed':
      return (
        <p role="alert" className="text-sm text-destructive">
          {t('loadFailed')}
        </p>
      );
    case 'loaded':
      return null;
  }
}

/** Bis die Zauber geladen sind, steht nichts zur Wahl. */
function selectable(spells: Loaded<readonly SpellOption[]>, missing: readonly SpellOption[]): readonly SpellOption[] {
  return spells.status === 'loaded' ? [...spells.data, ...missing] : [];
}

function OptionRow(props: {
  readonly characterId: string;
  readonly className: string;
  readonly option: SpellOption;
  readonly entry: { readonly alwaysPrepared: boolean; readonly locked: boolean } | null;
  readonly full: boolean;
}) {
  const t = useTranslations('characters.spells');
  const [checked, setChecked] = useOptimistic(props.entry !== null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const { option } = props;
  const key = { spellId: option.id, className: props.className };
  const send = (change: Parameters<typeof changeSpellsAction>[1]) =>
    startTransition(async () => {
      const state = await changeSpellsAction(props.characterId, change);
      setError(state.status === 'error' ? state.message : null);
    });
  const toggle = () =>
    startTransition(async () => {
      setChecked(!checked);
      const state = await changeSpellsAction(props.characterId, { kind: checked ? 'forget' : 'learn', ...key });
      setError(state.status === 'error' ? state.message : null);
    });
  return (
    <li
      className={cn(
        'flex items-center gap-2 rounded-xl border px-3 py-2',
        checked ? 'border-buff-border bg-secondary/50' : 'border-border',
      )}
    >
      <label className="flex min-h-8 min-w-0 flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={checked}
          disabled={pending || props.entry?.locked === true || (!checked && props.full)}
          onChange={toggle}
          className="size-4 shrink-0 accent-primary"
        />
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-medium text-heading">
            {option.name}
            <SpellFlags ritual={option.ritual} concentration={option.concentration} />
          </span>
          {error !== null && (
            <span role="alert" className="block text-xs text-destructive">
              {error}
            </span>
          )}
        </span>
      </label>
      {props.entry !== null && !props.entry.locked && option.level > 0 && (
        <button
          type="button"
          aria-pressed={props.entry.alwaysPrepared}
          aria-label={t('dialog.alwaysPrepared', { name: option.name })}
          title={t('alwaysPrepared')}
          disabled={pending}
          onClick={() => send({ kind: 'setAlwaysPrepared', ...key, alwaysPrepared: !props.entry?.alwaysPrepared })}
          className="grid size-8 shrink-0 place-items-center rounded-lg border border-transparent text-muted-foreground hover:border-buff-border aria-pressed:border-buff-border aria-pressed:bg-secondary aria-pressed:text-buff-foreground"
        >
          <Lock aria-hidden className="size-4" />
        </button>
      )}
    </li>
  );
}

function Tabs(props: {
  readonly label: string;
  readonly tabs: readonly { readonly key: string; readonly label: string }[];
  readonly current: string;
  readonly onSelect: (key: string) => void;
}) {
  return (
    <div role="tablist" aria-label={props.label} className="flex flex-wrap gap-1 rounded-xl bg-background p-1">
      {props.tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          aria-selected={tab.key === props.current}
          onClick={() => props.onSelect(tab.key)}
          className={cn(
            'min-h-8 rounded-lg px-3 text-sm',
            tab.key === props.current
              ? 'bg-secondary text-buff-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/** Gewählte Zauber übergehen die Klassenliste, damit sie sich abwählen lassen – auch wenn sie im Kompendium fehlen. */
function offered(
  option: SpellOption,
  filter: { readonly level: number; readonly spellList: SpellcastingClass | null; readonly query: string },
): boolean {
  return (
    option.level === filter.level &&
    (filter.spellList === null || option.classes.includes(filter.spellList)) &&
    (filter.query.trim() === '' || matchesSearch(option.name, filter.query))
  );
}

/** Im Zauberbuch zählt nur, was drinsteht – vorbereitet wird im Reiter, und dort gilt die Höchstzahl. */
function counterOf(
  spellClass: PrepareClass,
  level: number,
): { readonly text: string; readonly full: boolean; readonly inBook: number | null } {
  if (spellClass.mode === 'spellbook' && level > 0) {
    return { text: '', full: false, inBook: spellClass.entries.filter((entry) => entry.level > 0).length };
  }
  const { count, maximum } = level === 0 ? spellClass.cantrips : spellClass.spells;
  return maximum === null
    ? { text: String(count), full: false, inBook: null }
    : { text: `${count} / ${maximum}`, full: count >= maximum, inBook: null };
}

/** Zaubertricks nur, wenn die Klasse welche lernt; dann jeder Grad bis zum höchsten wirkbaren */
function gradesOf(spellClass: PrepareClass): number[] {
  const grades = Array.from({ length: spellClass.maxSpellLevel }, (_, index) => index + 1);
  return spellClass.cantrips.maximum === 0 ? grades : [0, ...grades];
}
