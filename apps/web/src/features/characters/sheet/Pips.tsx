import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

/** Verbleibende Anwendungen als gefüllte Punkte; Vorleser hören „3 von 4“. */
export function Pips(props: { readonly remaining: number; readonly maximum: number; readonly square?: boolean }) {
  const t = useTranslations('characters.sheet');
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      <span className="sr-only">{t('remaining', { remaining: props.remaining, maximum: props.maximum })}</span>
      {Array.from({ length: props.maximum }, (_, index) => (
        <span
          key={index}
          aria-hidden
          className={cn(
            'size-4 border',
            props.square === true ? 'rounded' : 'rounded-full',
            index < props.remaining ? 'border-primary bg-primary' : 'border-buff-border',
          )}
        />
      ))}
    </span>
  );
}
