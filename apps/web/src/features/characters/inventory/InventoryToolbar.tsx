import { Coins } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { EditableOnly } from '../sheet/SheetAccess';
import { CoinBookingForm } from './CoinBookingForm';
import type { InventoryToolbar as Toolbar, LoadModel } from './inventoryPresenter';

const CHIP = 'inline-flex min-h-10 flex-wrap items-center gap-2 rounded-full border px-3 py-1 text-sm';

/** Münzen, Traglast und Einstimmung in einer Zeile über den Kacheln */
export function InventoryToolbar(props: { readonly characterId: string; readonly toolbar: Toolbar }) {
  const t = useTranslations('characters.inventory');
  const { toolbar } = props;
  return (
    <div className="flex flex-wrap items-start gap-2.5">
      <section aria-label={t('coins')} className={cn(CHIP, 'border-buff-border bg-card pr-1.5')}>
        <Coins aria-hidden className="size-4 text-buff-foreground" />
        <dl className="flex items-center gap-2.5">
          {toolbar.coins.map((coin) => (
            <div key={coin.code} className="flex items-baseline gap-1">
              <dd className="font-semibold text-heading tabular-nums">{coin.value}</dd>
              <dt className="text-muted-foreground">{coin.code}</dt>
            </div>
          ))}
        </dl>
        <EditableOnly>
          <CoinBookingForm characterId={props.characterId} />
        </EditableOnly>
      </section>
      {toolbar.load !== null && <LoadChip load={toolbar.load} />}
      <span className={CHIP}>
        <span className="text-muted-foreground">{t('attunement')}</span>
        <span aria-hidden className="inline-flex gap-1">
          {Array.from({ length: toolbar.attunementLimit }, (_, index) => (
            <span
              key={index}
              className={cn(
                'size-2.5 rotate-45 border',
                index < toolbar.attuned ? 'border-primary bg-primary' : 'border-buff-border',
              )}
            />
          ))}
        </span>
        <strong className="text-heading tabular-nums">
          {toolbar.attuned} / {toolbar.attunementLimit}
        </strong>
      </span>
    </div>
  );
}

function LoadChip({ load }: { readonly load: LoadModel }) {
  const t = useTranslations('characters.inventory.load');
  return (
    <span className={CHIP}>
      <span className="text-muted-foreground">{t('label')}</span>
      <strong className="text-heading tabular-nums">{load.weight}</strong>
      <span className="text-muted-foreground">{t('of', { capacity: load.capacity })}</span>
      <span
        role="progressbar"
        aria-label={t('label')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={load.percent}
        className="relative inline-block h-1.5 w-20 rounded-full bg-border"
      >
        <span
          className={cn('block h-1.5 rounded-full', load.warning === null ? 'bg-primary' : 'bg-destructive')}
          style={{ width: `${load.percent}%` }}
        />
        {load.marks.map((mark) => (
          <span
            key={mark}
            aria-hidden
            className="absolute -top-0.5 h-2.5 w-0.5 bg-muted-foreground"
            style={{ left: `${mark}%` }}
          />
        ))}
      </span>
      {load.warning !== null && (
        <span className="rounded-full border border-destructive/60 px-2 text-xs text-destructive">{load.warning}</span>
      )}
    </span>
  );
}
