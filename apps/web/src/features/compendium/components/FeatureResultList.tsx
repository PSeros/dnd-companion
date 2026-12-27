import type { FeatureSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { catalogPage } from '../catalogPage';
import type { CatalogRequest } from '../catalogRequest';
import { CatalogResults } from './CatalogResults';
import { FeatureRows } from './FeatureRows';

/** Im Abenteuer führen die Links auf dessen Seiten, sonst ins globale Kompendium. */
export function FeatureResultList(props: {
  readonly features: readonly FeatureSummary[];
  readonly request: CatalogRequest;
}) {
  const t = useTranslations('abilities');
  return (
    <CatalogResults
      label={t('title')}
      empty={t('empty')}
      count={t('count', { count: props.features.length })}
      total={props.features.length}
      request={props.request}
    >
      <FeatureRows features={catalogPage(props.features, 0)} campaignId={props.request.campaignId} />
    </CatalogResults>
  );
}
