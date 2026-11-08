'use client';

import { ChevronRight, Lock, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useId, useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { FilterChip } from '../../compendium/components/FilterChip';
import { SpellFlags } from '../../compendium/components/SpellFlags';
import { useSheetEditable } from '../sheet/SheetAccess';
import { UsePips } from '../sheet/UsePips';
import { CastDialog } from './CastDialog';
import { ChangeButton } from './ChangeButton';
import {
  type CastTarget,
  endsConcentration,
  matchesSpellFilter,
  spellCastEntry,
  SPELL_FILTERS,
  type SpellFilter,
  type SpellGroupModel,
  type SpellRowModel,
} from './spellsPresenter';

interface SpellListProps {
  readonly characterId: string;
  readonly groups: readonly SpellGroupModel[];
  /** Aufgeklappte Inhalte je Zeile (`SpellRowModel.key`), auf dem Server gerendert */
  readonly details: Readonly<Record<string, ReactNode>>;
  readonly concentratingOn: string | null;
  /** Bei Klassenkombinationen steht die Klasse an jedem Zauber. */
  readonly showClass: boolean;
  /** Rechts in der Werkzeugleiste, etwa „Zauber vorbereiten“ */
  readonly actions: ReactNode;
  /** In Tiergestalt wird nicht gezaubert. */
  readonly castingBlocked: boolean;
  /** Wen die Wirkung eines Zaubers erreichen kann */
  readonly targets: readonly CastTarget[];
}

/** Zauber nach Grad, mit den Plätzen in der Überschrift; Suche und Filter wirken sofort im Browser. */
export function SpellList(props: SpellListProps) {
  const t = useTranslations('characters.spells');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SpellFilter>('all');
  const groups = props.groups.map((group) => ({
    ...group,
    rows: group.rows.filter((row) => matchesSpellFilter(row, filter, query)),
  }));
  const filtering = filter !== 'all' || query.trim() !== '';
  const visible = filtering ? groups.filter((group) => group.rows.length > 0) : groups;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-48 flex-1">
          <span className="sr-only">{t('search')}</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            className="pl-9"
          />
        </label>
        {props.actions}
      </div>
      <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-1.5">
        {SPELL_FILTERS.map((key) => (
          <FilterChip key={key} pressed={filter === key} onToggle={() => setFilter(key)}>
            {t(`filters.${key}`)}
          </FilterChip>
        ))}
      </div>
      {props.groups.length === 0 && (
        <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">{t('empty')}</p>
      )}
      {filtering && visible.length === 0 && props.groups.length > 0 && (
        <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">{t('noMatch')}</p>
      )}
      {visible.map((group) => (
        <SpellGroup key={group.level} {...props} group={group} />
      ))}
    </div>
  );
}

function SpellGroup(props: SpellListProps & { readonly group: SpellGroupModel }) {
  const t = useTranslations('characters.spells');
  const { group } = props;
  return (
    <section aria-label={group.title} className="overflow-hidden rounded-2xl border bg-card">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b bg-background/40 px-4 py-2">
        <h3 className="font-display text-base font-semibold text-heading">{group.title}</h3>
        {group.slots !== null && (
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {t('slots', { remaining: group.slots.remaining, maximum: group.slots.maximum })}
            </span>
            <UsePips
              characterId={props.characterId}
              target={{ kind: 'pool', poolId: group.slots.poolId }}
              label={t('slotsLabel', { grade: group.title })}
              remaining={group.slots.remaining}
              maximum={group.slots.maximum}
            />
          </div>
        )}
      </header>
      {group.rows.length === 0 ? (
        <p className="px-4 py-3 text-sm text-muted-foreground">{t('emptyGrade')}</p>
      ) : (
        <ul className="divide-y">
          {group.rows.map((row) => (
            <SpellRow key={row.key} {...props} row={row} />
          ))}
        </ul>
      )}
    </section>
  );
}

function SpellRow(props: SpellListProps & { readonly row: SpellRowModel }) {
  const [open, setOpen] = useState(false);
  const [casting, setCasting] = useState(false);
  const detailId = useId();
  const { row } = props;
  return (
    <li>
      <div className="flex items-center gap-2 py-1 pr-3 pl-1">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailId}
          onClick={() => setOpen(!open)}
          className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-left hover:bg-background/40"
        >
          <ChevronRight
            aria-hidden
            className={cn('size-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-90')}
          />
          <RowSummary row={row} showClass={props.showClass} />
        </button>
        {row.preparable && <PrepareToggle characterId={props.characterId} row={row} />}
        <CastControl {...props} casting={casting} onToggle={() => setCasting(!casting)} />
      </div>
      {casting && <CastPanel {...props} onDone={() => setCasting(false)} />}
      <div id={detailId} hidden={!open} className="px-4 pt-1 pb-4 sm:pl-11">
        {open && props.details[row.key]}
      </div>
    </li>
  );
}

/** Zauber mit Wirkung öffnen den Dialog, alle anderen klappen die Plätze auf. */
function CastControl(
  props: SpellListProps & {
    readonly row: SpellRowModel;
    readonly casting: boolean;
    readonly onToggle: () => void;
  },
) {
  const t = useTranslations('characters.spells');
  const editable = useSheetEditable();
  const { row, casting } = props;
  if (!editable || props.castingBlocked || (row.castOptions.length === 0 && !row.castsWithoutSlot)) {
    return null;
  }
  return row.dialog !== null ? (
    <CastDialog
      characterId={props.characterId}
      entry={spellCastEntry(row, t)}
      dialog={row.dialog}
      targets={props.targets}
      concentratingOn={props.concentratingOn}
    />
  ) : (
    <button
      type="button"
      aria-expanded={casting}
      onClick={props.onToggle}
      className={cn(
        'min-h-9 rounded-lg border border-primary px-3 text-sm font-medium',
        casting ? 'bg-primary text-primary-foreground' : 'text-buff-foreground hover:bg-secondary',
      )}
    >
      {t('cast')}
    </button>
  );
}

function RowSummary(props: { readonly row: SpellRowModel; readonly showClass: boolean }) {
  const t = useTranslations('characters.spells');
  const { row } = props;
  return (
    <span className="min-w-0 flex-1">
      <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className={cn('font-semibold', row.ready ? 'text-heading' : 'text-muted-foreground')}>{row.name}</span>
        <SpellFlags ritual={row.ritual} concentration={row.concentration} />
        {row.alwaysPrepared && (
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">
            <Lock aria-hidden className="size-3" />
            {t('alwaysPrepared')}
          </span>
        )}
        {props.showClass && (
          <span className="text-xs text-muted-foreground">{t('forClass', { className: row.className })}</span>
        )}
      </span>
      {row.meta !== '' && <span className="block text-xs text-muted-foreground">{row.meta}</span>}
    </span>
  );
}

/** Nur im Zauberbuch: vorbereiten und wieder ablegen, ohne den Dialog zu öffnen */
function PrepareToggle(props: { readonly characterId: string; readonly row: SpellRowModel }) {
  const t = useTranslations('characters.spells');
  const { row } = props;
  return (
    <ChangeButton
      characterId={props.characterId}
      request={{
        kind: 'spells',
        change: { kind: 'setPrepared', spellId: row.spellId, className: row.className, prepared: !row.ready },
      }}
      pressed={row.ready}
      className="min-h-9 rounded-lg border border-buff-border px-3 text-xs text-buff-foreground aria-pressed:bg-secondary"
    >
      {t(row.ready ? 'prepared' : 'prepare')}
    </ChangeButton>
  );
}

function CastPanel(props: SpellListProps & { readonly row: SpellRowModel; readonly onDone: () => void }) {
  const t = useTranslations('characters.spells');
  const { row } = props;
  const cast = (poolId: string | null) => ({
    kind: 'state' as const,
    change: { kind: 'castSpell' as const, spellId: row.spellId, poolId },
  });
  return (
    <div className="mx-3 mb-3 space-y-2 rounded-xl border border-buff-border bg-secondary/40 p-3 sm:ml-11">
      {row.castOptions.length > 0 && <p className="text-xs text-muted-foreground">{t('castWith')}</p>}
      <div className="flex flex-wrap gap-2">
        {row.castOptions.map((option) => (
          <ChangeButton
            key={option.poolId}
            characterId={props.characterId}
            request={cast(option.poolId)}
            disabled={option.remaining === 0}
            onDone={props.onDone}
            className="min-h-10 rounded-lg border border-primary bg-background px-3 text-sm text-heading hover:bg-secondary"
          >
            {option.label}
            <span className="ml-1.5 text-xs text-muted-foreground">
              · {t('free', { count: option.remaining ?? 0 })}
            </span>
          </ChangeButton>
        ))}
        {row.castsWithoutSlot && (
          <ChangeButton
            characterId={props.characterId}
            request={cast(null)}
            onDone={props.onDone}
            className="min-h-10 rounded-lg border border-primary bg-background px-3 text-sm text-heading hover:bg-secondary"
          >
            {t(row.ritual ? 'asRitual' : 'withoutSlot')}
          </ChangeButton>
        )}
      </div>
      {endsConcentration(row, props.concentratingOn) && (
        <p className="text-xs text-buff-foreground">{t('endsConcentration', { name: props.concentratingOn ?? '' })}</p>
      )}
    </div>
  );
}
