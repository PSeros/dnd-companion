import { SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import { loadCatalogRowsAction } from '../actions';
import type { CatalogRequest } from '../catalogRequest';
import { EndlessRows } from './EndlessRows';

/** Rahmen jeder Trefferliste: Zähler, die ersten Zeilen und beim Herunterscrollen die nächsten */
export function CatalogResults(props: {
  readonly label: string;
  readonly empty: string;
  readonly count: string;
  readonly total: number;
  readonly request: CatalogRequest;
  readonly columns?: ReactNode;
  /** Die ersten Zeilen */
  readonly children: ReactNode;
}) {
  const { request } = props;
  if (props.total === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-12 text-center">
        <SearchX aria-hidden className="size-9 text-primary" />
        <p className="mt-3 text-muted-foreground">{props.empty}</p>
      </div>
    );
  }
  return (
    <section aria-label={props.label}>
      <p className="mb-3 text-sm text-muted-foreground" role="status">
        {props.count}
      </p>
      <ul className="divide-y rounded-xl border bg-card">
        {props.columns}
        <EndlessRows key={request.query} total={props.total} loadMore={loadCatalogRowsAction.bind(null, request)}>
          {props.children}
        </EndlessRows>
      </ul>
    </section>
  );
}
