import type { SpellSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { catalogPage } from '../catalogPage';
import type { CatalogRequest } from '../catalogRequest';
import { CatalogResults } from './CatalogResults';
import { SpellRows } from './SpellRows';

/** Im Abenteuer führen die Links auf dessen Seiten, sonst ins globale Kompendium. */
export function SpellResultList(props: { readonly spells: readonly SpellSummary[]; readonly request: CatalogRequest }) {
  const t = useTranslations('spells');
  return (
    <CatalogResults
      label={t('title')}
      empty={t('empty')}
      count={t('count', { count: props.spells.length })}
      total={props.spells.length}
      request={props.request}
    >
      <SpellRows spells={catalogPage(props.spells, 0)} campaignId={props.request.campaignId} />
    </CatalogResults>
  );
}
