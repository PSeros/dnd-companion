import type { FeatureSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { RuleTooltip } from './RuleTooltip';

/** Merkmale einer Klasse als knappe Liste nach Stufe, jedes mit Vorschau und Link */
export function FeatureLinkList({ features }: { readonly features: readonly FeatureSummary[] }) {
  const t = useTranslations('abilities');
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {features.map((feature) => (
        <li key={feature.id} className="flex items-baseline gap-4 px-4 py-2.5 sm:px-5">
          <span className="w-16 shrink-0 text-sm whitespace-nowrap text-buff-foreground">
            {feature.level === null ? '' : t('level', { level: feature.level })}
          </span>
          <RuleTooltip
            kind="feature"
            slug={feature.slug}
            edition={feature.edition}
            href={compendiumHref({ kind: 'feature', slug: feature.slug, edition: feature.edition })}
            className="font-medium text-heading underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground hover:decoration-primary"
          >
            {feature.name}
          </RuleTooltip>
        </li>
      ))}
    </ul>
  );
}
