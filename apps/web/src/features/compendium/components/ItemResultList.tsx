import type { ItemSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { catalogPage } from '../catalogPage';
import type { CatalogRequest } from '../catalogRequest';
import { CatalogResults } from './CatalogResults';
import { ItemRows } from './ItemRows';

/** Die Treffer der Schatzkammer: Name mit Art und Seltenheit, rechts Kosten und Gewicht */
export function ItemResultList(props: { readonly items: readonly ItemSummary[]; readonly request: CatalogRequest }) {
  const t = useTranslations('items');
  return (
    <CatalogResults
      label={t('title')}
      empty={t('empty')}
      count={t('count', { count: props.items.length })}
      total={props.items.length}
      request={props.request}
    >
      <ItemRows items={catalogPage(props.items, 0)} />
    </CatalogResults>
  );
}
