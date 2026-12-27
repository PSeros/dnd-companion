'use client';

import { useTranslations } from 'next-intl';
import { Fragment, type ReactNode, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { CATALOG_PAGE_SIZE } from '../catalogPage';

/** So weit vor dem Ende geht es los, damit man beim Scrollen selten wartet. */
const LOAD_AHEAD = '800px 0px';

/**
 * Nachgeladene Zeilen je Server-Antwort. Beim Zurückblättern zeigt Next dieselbe Antwort noch einmal; dann stehen die
 * Zeilen sofort wieder da und die Scrollposition stimmt. Eine neue Antwort beginnt von vorn.
 */
const loadedAfter = new WeakMap<object, readonly ReactNode[]>();

/** Zeilen einer langen Liste: Die ersten kommen mit der Seite, die nächsten beim Herunterscrollen. */
export function EndlessRows(props: {
  readonly total: number;
  readonly loadMore: (offset: number) => Promise<ReactNode>;
  readonly children: ReactNode;
}) {
  const { children, loadMore } = props;
  const [batches, setBatches] = useState<readonly ReactNode[]>(() => rememberedAfter(children));
  const [failed, setFailed] = useState(false);
  const end = useRef<HTMLLIElement>(null);
  const loading = useRef(false);
  const offset = (batches.length + 1) * CATALOG_PAGE_SIZE;

  useEffect(() => {
    if (typeof children === 'object' && children !== null) {
      loadedAfter.set(children, batches);
    }
  }, [children, batches]);

  useEffect(() => {
    if (end.current === null || failed) {
      return undefined;
    }
    const load = async () => {
      if (loading.current) {
        return;
      }
      loading.current = true;
      try {
        const rows = await loadMore(offset);
        setBatches((current) => [...current, rows]);
      } catch {
        setFailed(true);
      } finally {
        loading.current = false;
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void load();
        }
      },
      { rootMargin: LOAD_AHEAD },
    );
    observer.observe(end.current);
    return () => observer.disconnect();
  }, [loadMore, offset, failed]);

  return (
    <>
      {children}
      {batches.map((rows, index) => (
        <Fragment key={index}>{rows}</Fragment>
      ))}
      {offset < props.total && (
        <li ref={end} className="px-4 py-3 sm:px-5">
          {failed ? <LoadFailed onRetry={() => setFailed(false)} /> : <LoadingRow />}
        </li>
      )}
    </>
  );
}

function rememberedAfter(first: ReactNode): readonly ReactNode[] {
  return typeof first === 'object' && first !== null ? (loadedAfter.get(first) ?? []) : [];
}

function LoadingRow() {
  const t = useTranslations('compendium.results');
  return (
    <div aria-label={t('loading')} className="space-y-2">
      <Skeleton className="h-5 w-1/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

function LoadFailed({ onRetry }: { readonly onRetry: () => void }) {
  const t = useTranslations('compendium.results');
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-destructive">
      {t('failed')}
      <Button type="button" variant="outline" size="sm" onClick={onRetry}>
        {t('retry')}
      </Button>
    </div>
  );
}
