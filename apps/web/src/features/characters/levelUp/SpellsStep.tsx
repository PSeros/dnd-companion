'use client';

import { matchesSearch, type SpellReference } from '@dnd/domain';
import { Check, Plus, Repeat, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { SpellFlags } from '../../compendium/components/SpellFlags';
import type { SpellOption } from '../spells/PrepareSpellsDialog';
import { offeredTo, type SpellChoiceSlots, type SpellPlan } from './levelUpComparison';
import type { LevelUpStepProps } from './levelUpInput';
import { learnedCounts, withSpellSwapped, withSpellToggled } from './levelUpDraft';

/** Was die Zauberwahl braucht – im Stufenaufstieg wie beim Anlegen eines Charakters */
export interface SpellChoicesProps {
  readonly plan: SpellPlan;
  readonly options: readonly SpellOption[];
  /** Neu gewählte Zauber (Kennungen) */
  readonly learn: readonly string[];
  /** Getauschte bekannte Zauber */
  readonly forget: readonly string[];
  readonly onToggle: (spellId: string) => void;
  readonly onSwap: (spellId: string) => void;
}

export function SpellsStep(props: LevelUpStepProps & { readonly plan: SpellPlan }) {
  const { draft, onChange } = props;
  return (
    <SpellChoices
      plan={props.plan}
      options={props.input.spells}
      learn={draft.learn}
      forget={draft.forget}
      onToggle={(id) => onChange(withSpellToggled(draft, id))}
      onSwap={(id) => onChange(withSpellSwapped(draft, id))}
    />
  );
}

/**
 * Wie in Baldur's Gate 3: oben die Plätze der Klasse mit dem Neuen, darunter die Zauber zum Hinzufügen. Bekannte
 * Zauber lassen sich mit der Stufe gegen einen anderen tauschen.
 */
export function SpellChoices(props: SpellChoicesProps) {
  const t = useTranslations('characters');
  const { plan, learn, forget } = props;
  const learned = learn.flatMap((id) => props.options.filter((option) => option.id === id));
  const counts = learnedCounts(learn, props.options);
  const room = {
    cantrips: roomLeft(plan.cantrips, counts.cantrips),
    spells:
      plan.mode === 'spellbook'
        ? plan.spells.required - counts.spells
        : roomLeft(plan.spells, counts.spells - forget.length),
  };
  return (
    <div className="space-y-5">
      <div className="space-y-4 rounded-2xl border bg-card p-5">
        {(plan.cantrips.maximum ?? 0) > 0 && (
          <SlotRow
            title={t('spells.cantrips')}
            counter={counter(plan.cantrips, counts.cantrips)}
            current={plan.cantrips.current}
            learned={learned.filter((option) => option.level === 0)}
            onRemove={props.onToggle}
          />
        )}
        <SlotRow
          title={t(`levelUp.spellCount.${plan.mode}`)}
          counter={
            plan.mode === 'spellbook'
              ? t('levelUp.newInBook', { count: counts.spells, total: plan.spells.required })
              : counter(plan.spells, counts.spells - forget.length)
          }
          current={plan.spells.current}
          learned={learned.filter((option) => option.level > 0)}
          onRemove={props.onToggle}
          swap={plan.swappable ? { forgotten: forget, onSwap: props.onSwap } : null}
        />
      </div>
      <SpellPicker {...props} room={room} />
    </div>
  );
}

function roomLeft(slots: SpellChoiceSlots, learned: number): number {
  return slots.maximum === null ? Number.POSITIVE_INFINITY : slots.maximum - slots.current.length - learned;
}

function counter(slots: SpellChoiceSlots, learned: number): string {
  const count = slots.current.length + learned;
  return slots.maximum === null ? String(count) : `${count} / ${slots.maximum}`;
}

function SlotRow(props: {
  readonly title: string;
  readonly counter: string;
  readonly current: readonly SpellReference[];
  readonly learned: readonly SpellOption[];
  readonly onRemove: (id: string) => void;
  readonly swap?: { readonly forgotten: readonly string[]; readonly onSwap: (id: string) => void } | null;
}) {
  const t = useTranslations('characters.levelUp');
  return (
    <section className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-wide">{props.title}</h2>
        <span className="text-sm text-buff-foreground tabular-nums">{props.counter}</span>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {props.current.map((spell) => {
          const forgotten = props.swap?.forgotten.includes(spell.id) ?? false;
          return (
            <li
              key={spell.id}
              className={cn(
                'inline-flex min-h-9 items-center gap-1.5 rounded-lg border bg-background px-3 text-sm',
                forgotten && 'border-destructive/60 text-muted-foreground line-through',
              )}
            >
              {spell.name}
              {props.swap != null && (
                <button
                  type="button"
                  aria-pressed={forgotten}
                  aria-label={t('swapSpell', { name: spell.name })}
                  title={t('swapSpell', { name: spell.name })}
                  onClick={() => props.swap?.onSwap(spell.id)}
                  className="grid size-6 place-items-center rounded text-muted-foreground hover:text-foreground"
                >
                  <Repeat aria-hidden className="size-3.5" />
                </button>
              )}
            </li>
          );
        })}
        {props.learned.map((option) => (
          <li
            key={option.id}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-primary bg-secondary px-3 text-sm text-buff-foreground"
          >
            {option.name}
            <button
              type="button"
              aria-label={t('removeSpell', { name: option.name })}
              onClick={() => props.onRemove(option.id)}
              className="grid size-6 place-items-center rounded hover:text-foreground"
            >
              <X aria-hidden className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Suche und Grade wie im Zauber-Reiter; ein Klick nimmt einen Zauber dazu oder wieder heraus */
function SpellPicker(
  props: SpellChoicesProps & { readonly room: { readonly cantrips: number; readonly spells: number } },
) {
  const t = useTranslations('characters');
  const { plan } = props;
  const grades = [
    ...((plan.cantrips.maximum ?? 0) > 0 ? [0] : []),
    ...Array.from({ length: plan.maxSpellLevel }, (_, index) => index + 1),
  ];
  const [grade, setGrade] = useState(grades[0] ?? 1);
  const [query, setQuery] = useState('');
  const owned = new Set([...plan.cantrips.current, ...plan.spells.current].map((spell) => spell.id));
  const options = props.options.filter(
    (option) =>
      option.level === grade &&
      offeredTo(option, plan) &&
      !owned.has(option.id) &&
      (query.trim() === '' || matchesSearch(option.name, query)),
  );
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          type="search"
          aria-label={t('spells.search')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('spells.searchPlaceholder')}
          className="max-w-64 min-w-48 flex-1"
        />
        <div role="tablist" aria-label={t('spells.dialog.grades')} className="flex flex-wrap gap-1">
          {grades.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={key === grade}
              onClick={() => setGrade(key)}
              className={cn(
                'inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm transition-colors',
                key === grade ? 'border-primary bg-secondary text-secondary-foreground' : 'hover:border-primary/50',
              )}
            >
              {key === 0 ? t('spells.cantrips') : t('spells.grade', { level: key })}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
        {options.length === 0 && <li className="px-4 py-3 text-sm text-muted-foreground">{t('spells.noMatch')}</li>}
        {options.map((option) => {
          const chosen = props.learn.includes(option.id);
          const full = (option.level === 0 ? props.room.cantrips : props.room.spells) <= 0;
          return (
            <li
              key={option.id}
              className={cn('flex items-center justify-between gap-3 px-4 py-2', chosen && 'bg-secondary/60')}
            >
              <span className="flex items-center gap-1.5 font-medium text-heading">
                {option.name}
                <SpellFlags ritual={option.ritual} concentration={option.concentration} />
              </span>
              <button
                type="button"
                aria-pressed={chosen}
                aria-label={t(chosen ? 'levelUp.removeSpell' : 'levelUp.addSpell', { name: option.name })}
                disabled={!chosen && full}
                onClick={() => props.onToggle(option.id)}
                className={cn(
                  'grid size-9 shrink-0 place-items-center rounded-lg border transition-colors disabled:opacity-40',
                  chosen ? 'border-primary bg-primary text-primary-foreground' : 'enabled:hover:border-primary/50',
                )}
              >
                {chosen ? <Check aria-hidden className="size-4" /> : <Plus aria-hidden className="size-4" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
