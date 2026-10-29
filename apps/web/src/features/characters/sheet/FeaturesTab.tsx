import type { CharacterView } from '@dnd/application';
import type { CharacterFeatureGroup } from '@dnd/domain';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { featureSubtitle } from '../../compendium/presenters/featureLabels';
import { featureGroupsOf, featuresInGroup, SHEET_PARAM, SHEET_TABS } from './sheetPresenter';

/** Die Merkmale aus Klasse, Volk und Hintergrund zum Aufklappen, filterbar nach Herkunft */
export function FeaturesTab(props: { readonly view: CharacterView; readonly group: CharacterFeatureGroup | null }) {
  const t = useTranslations();
  const { view, group } = props;
  const base = `/characters/${view.character.id}?${SHEET_PARAM.tab}=${SHEET_TABS.features}`;
  const features = featuresInGroup(view.features, group);
  if (view.features.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed p-6 text-muted-foreground">{t('characters.sheet.noFeatures')}</p>
    );
  }
  return (
    <div className="space-y-4">
      <nav aria-label={t('characters.sheet.featureFilter')} className="flex flex-wrap gap-2">
        {[null, ...featureGroupsOf(view.features)].map((candidate) => (
          <Link
            key={candidate ?? 'all'}
            href={(candidate === null ? base : `${base}&${SHEET_PARAM.group}=${candidate}`) as Route}
            aria-current={candidate === group ? 'page' : undefined}
            scroll={false}
            className={cn(
              'inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm transition-colors',
              candidate === group ? 'border-primary bg-secondary text-secondary-foreground' : 'hover:border-primary/50',
            )}
          >
            {t(`characters.sheet.groups.${candidate ?? 'all'}`)}
          </Link>
        ))}
      </nav>
      <div className="space-y-2.5">
        {features.map(({ feature }, index) => (
          <details key={feature.id} open={index === 0} className="group rounded-2xl border bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
              <span>
                <span className="font-semibold text-heading">{feature.name}</span>{' '}
                <span className="text-xs text-muted-foreground">· {featureSubtitle(feature, t)}</span>
              </span>
              {feature.level !== null && (
                <span className="text-xs whitespace-nowrap text-buff-foreground">
                  {t('abilities.level', { level: feature.level })}
                </span>
              )}
            </summary>
            <div className="space-y-2 px-4 pb-4">
              <Markdown className="prose-sm">{feature.description}</Markdown>
              <Link
                href={compendiumHref({ kind: 'feature', slug: feature.slug, edition: feature.edition }) as Route}
                className="text-sm text-buff-foreground hover:underline"
              >
                {t('characters.sheet.openInCompendium')}
              </Link>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
