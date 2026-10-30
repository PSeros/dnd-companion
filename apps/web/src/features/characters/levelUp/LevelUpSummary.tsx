'use client';

import type { FeatureSummary } from '@dnd/application';
import { AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { RuleTooltip } from '../../compendium/components/RuleTooltip';
import { changed, type PreviewRow } from './levelUpPreview';

/** Die Seitenleiste: was sich ändert, was neu ist, und der Knopf zum Aufsteigen */
export function LevelUpSummary(props: {
  readonly name: string;
  readonly classLine: string;
  readonly level: number;
  readonly rows: readonly PreviewRow[];
  readonly features: readonly FeatureSummary[];
  /** Gewähltes Talent und neue Zauber */
  readonly additions: readonly string[];
  readonly ready: boolean;
  readonly pending: boolean;
  readonly error: string | null;
  readonly onSubmit: () => void;
}) {
  const t = useTranslations('characters.levelUp');
  return (
    <aside aria-label={t('summary')} className="space-y-5 rounded-2xl border bg-card p-5">
      <div>
        <p className="font-display text-xl font-semibold text-heading">{props.name}</p>
        <p className="text-sm text-muted-foreground">{props.classLine}</p>
      </div>
      <dl className="divide-y text-sm">
        {props.rows.map((row) => (
          <div key={row.key} className="flex items-baseline justify-between gap-3 py-1.5">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-right whitespace-nowrap tabular-nums">
              {row.before !== null && changed(row) && <span className="text-muted-foreground">{row.before} → </span>}
              <span className={cn(changed(row) ? 'font-semibold text-buff-foreground' : 'text-heading')}>
                {row.after}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      {(props.features.length > 0 || props.additions.length > 0) && (
        <section aria-labelledby="new-at-level" className="space-y-2">
          <h2 id="new-at-level" className="text-sm font-semibold">
            {t('newAtLevel', { level: props.level })}
          </h2>
          <ul className="space-y-1 text-sm">
            {props.features.map((feature) => (
              <li key={feature.id}>
                <RuleTooltip
                  kind="feature"
                  slug={feature.slug}
                  edition={feature.edition}
                  href={compendiumHref({ kind: 'feature', slug: feature.slug, edition: feature.edition })}
                  newTab
                  className="text-buff-foreground underline decoration-border decoration-dotted underline-offset-4 hover:decoration-primary"
                >
                  {feature.name}
                </RuleTooltip>
              </li>
            ))}
            {props.additions.map((addition) => (
              <li key={addition} className="text-heading">
                {addition}
              </li>
            ))}
          </ul>
        </section>
      )}
      {props.error !== null && (
        <Alert variant="destructive">
          <AlertCircle aria-hidden />
          <AlertDescription>{props.error}</AlertDescription>
        </Alert>
      )}
      <Button
        type="button"
        size="lg"
        className="w-full"
        disabled={!props.ready || props.pending}
        onClick={props.onSubmit}
      >
        {t('submit')}
      </Button>
    </aside>
  );
}
