import type { FeatureSummary } from '@dnd/application';
import { SearchX } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { featureSubtitle } from '../presenters/featureLabels';
import { EntryBadges } from './EntryBadges';
import { RuleTooltip } from './RuleTooltip';

/** `campaignId`: Links führen auf die Seiten des Abenteuers, sonst ins globale Kompendium. */
export function FeatureResultList(props: {
  readonly features: readonly FeatureSummary[];
  readonly campaignId?: string;
}) {
  const t = useTranslations('abilities');
  if (props.features.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-12 text-center">
        <SearchX aria-hidden className="size-9 text-primary" />
        <p className="mt-3 text-muted-foreground">{t('empty')}</p>
      </div>
    );
  }
  return (
    <section aria-label={t('title')}>
      <p className="mb-3 text-sm text-muted-foreground" role="status">
        {t('count', { count: props.features.length })}
      </p>
      <ul className="divide-y rounded-xl border bg-card">
        {props.features.map((feature) => (
          <FeatureRow key={feature.id} feature={feature} campaignId={props.campaignId} />
        ))}
      </ul>
    </section>
  );
}

function FeatureRow({ feature, campaignId }: { readonly feature: FeatureSummary; readonly campaignId?: string }) {
  const t = useTranslations();
  const href = compendiumHref({ kind: 'feature', slug: feature.slug, edition: feature.edition, campaignId });
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:px-5">
      <div className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2">
          <RuleTooltip
            kind="feature"
            slug={feature.slug}
            edition={feature.edition}
            href={href}
            className="font-medium text-heading underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground hover:decoration-primary"
          >
            {feature.name}
          </RuleTooltip>
          <EntryBadges edition={feature.edition} source={feature.source} showEdition={campaignId === undefined} />
        </span>
        <p className="truncate text-xs text-muted-foreground">{featureSubtitle(feature, t)}</p>
      </div>
      {feature.level !== null && (
        <span className="justify-self-end text-sm whitespace-nowrap text-buff-foreground">
          {t('abilities.level', { level: feature.level })}
        </span>
      )}
    </li>
  );
}
