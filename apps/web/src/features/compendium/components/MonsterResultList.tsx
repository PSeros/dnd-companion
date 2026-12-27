import type { MonsterSummary } from '@dnd/application';
import { useTranslations } from 'next-intl';
import { catalogPage } from '../catalogPage';
import type { CatalogRequest } from '../catalogRequest';
import { CatalogResults } from './CatalogResults';
import { MonsterRows, MonsterColumnTitles } from './MonsterRows';

/** Die Treffer des Bestiariums: Name mit Größe und Typ, dann HG, RK, TP, Bewegungsrate und weitere Bewegungsarten */
export function MonsterResultList(props: {
  readonly monsters: readonly MonsterSummary[];
  readonly request: CatalogRequest;
}) {
  const t = useTranslations('monsters');
  return (
    <CatalogResults
      label={t('title')}
      empty={t('empty')}
      count={t('count', { count: props.monsters.length })}
      total={props.monsters.length}
      request={props.request}
      columns={<MonsterColumnTitles />}
    >
      <MonsterRows monsters={catalogPage(props.monsters, 0)} />
    </CatalogResults>
  );
}
