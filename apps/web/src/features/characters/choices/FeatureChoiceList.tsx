'use client';

import type { ChoiceDemand, ChoicePick, FeatureSelection } from '@dnd/domain';
import { Check, Info } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { RuleTooltip } from '../../compendium/components/RuleTooltip';
import { requiredPicks, slugOfPick, toggledPick } from './choicePresenter';

/**
 * Wahlen zu Merkmalen (Kampfstil, Anrufungen, Expertise …): je Merkmal ein Abschnitt mit Zähler und Optionen zum
 * Anklicken. `locked` sperrt eine bereits gewählte Option gegen Abwählen (Tauschregel beim Aufstieg).
 */
export function FeatureChoiceList(props: {
  readonly demands: readonly ChoiceDemand[];
  readonly onChange: (selection: FeatureSelection) => void;
  readonly locked?: (demand: ChoiceDemand, pick: ChoicePick) => boolean;
}) {
  if (props.demands.length === 0) {
    return null;
  }
  return (
    <div className="space-y-6">
      {props.demands.map((demand) => (
        <ChoiceSection key={demand.feature.id} {...props} demand={demand} />
      ))}
    </div>
  );
}

function ChoiceSection(props: {
  readonly demand: ChoiceDemand;
  readonly onChange: (selection: FeatureSelection) => void;
  readonly locked?: (demand: ChoiceDemand, pick: ChoicePick) => boolean;
}) {
  const t = useTranslations();
  const { demand } = props;
  const expertise = demand.choice.source.kind === 'expertise';
  const required = requiredPicks(demand);
  const full = demand.picks.length >= demand.count;
  return (
    <section aria-label={demand.feature.name} className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold">{demand.feature.name}</h3>
        <span
          className={cn(
            'text-sm tabular-nums',
            demand.picks.length >= required ? 'text-buff-foreground' : 'text-muted-foreground',
          )}
        >
          {demand.picks.length} / {required}
        </span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {demand.options.map((option) => {
          const chosen = demand.picks.some((pick) => pick.id === option.id);
          const blocked = chosen ? (props.locked?.(demand, option) ?? false) : full;
          return (
            <li key={option.id} className="flex items-center">
              <button
                type="button"
                role="checkbox"
                aria-checked={chosen}
                disabled={blocked}
                onClick={() => props.onChange(toggledPick(demand, option))}
                className={cn(
                  'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors disabled:opacity-40',
                  chosen ? 'border-primary bg-secondary text-secondary-foreground' : 'enabled:hover:border-primary/50',
                )}
              >
                {chosen && <Check aria-hidden className="size-3.5" />}
                {expertise ? t(`skills.${option.id}`) : option.name}
              </button>
              {!expertise && (
                <RuleTooltip
                  kind="feature"
                  slug={slugOfPick(option)}
                  edition={demand.feature.edition}
                  href={compendiumHref({ kind: 'feature', slug: slugOfPick(option), edition: demand.feature.edition })}
                  newTab
                  className="grid size-8 place-items-center text-muted-foreground hover:text-buff-foreground"
                >
                  <Info aria-hidden className="size-4" />
                  <span className="sr-only">{t('characters.choices.details', { name: option.name })}</span>
                </RuleTooltip>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
