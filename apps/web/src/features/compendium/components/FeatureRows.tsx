import type { FeatureSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { featureSubtitle } from '../presenters/featureLabels';
import { EntryBadges } from './EntryBadges';
import { RuleTooltip } from './RuleTooltip';

export function FeatureRows(props: { readonly features: readonly FeatureSummary[]; readonly campaignId?: string }) {
  return props.features.map((feature) => (
    <FeatureRow key={feature.id} feature={feature} campaignId={props.campaignId} />
  ));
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
