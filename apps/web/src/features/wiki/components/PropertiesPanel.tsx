'use client';

import type { WikiProperty } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';

/** Auf der Seite trägt man nur Werte ein; welche Felder es gibt, bestimmt die Vorlage. */
export function PropertiesPanel(props: {
  readonly properties: readonly WikiProperty[];
  readonly onChange: (properties: readonly WikiProperty[]) => void;
}) {
  const t = useTranslations('wiki.properties');
  if (props.properties.length === 0) {
    return null;
  }
  const update = (index: number, value: string) =>
    props.onChange(props.properties.map((row, i) => (i === index ? { ...row, value } : row)));
  return (
    <section aria-label={t('title')} className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{t('title')}</h2>
      {props.properties.map((property, index) => (
        <label key={property.key} className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{property.key}</span>
          <Input value={property.value} onChange={(event) => update(index, event.target.value)} />
        </label>
      ))}
    </section>
  );
}
