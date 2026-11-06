'use client';

import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { TemplateFieldRow } from '../wikiDraft';

/** Nur hier entstehen, ändern und verschwinden die Felder des Steckbriefs. */
export function TemplateFieldsPanel(props: {
  readonly fields: readonly TemplateFieldRow[];
  readonly onChange: (fields: readonly TemplateFieldRow[]) => void;
}) {
  const t = useTranslations('wiki.templateEditor');
  const rename = (index: number, key: string) =>
    props.onChange(props.fields.map((row, i) => (i === index ? { ...row, key } : row)));
  return (
    <section aria-label={t('fields')} className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{t('fields')}</h2>
      <ul className="flex flex-col gap-2">
        {props.fields.map((field, index) => (
          <li key={index} className="flex items-center gap-1">
            <Input aria-label={t('field')} value={field.key} onChange={(event) => rename(index, event.target.value)} />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="text-muted-foreground"
              aria-label={t('removeField', { key: field.key })}
              onClick={() => props.onChange(props.fields.filter((_, i) => i !== index))}
            >
              <X aria-hidden />
            </Button>
          </li>
        ))}
      </ul>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => props.onChange([...props.fields, { key: '', value: '', originalKey: null }])}
      >
        <Plus aria-hidden />
        {t('addField')}
      </Button>
    </section>
  );
}
