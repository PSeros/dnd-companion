'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Markdown } from '@/components/markdown/Markdown';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

/** Markdown-Eingabe mit Vorschau; der Text bleibt beim Umschalten im Formular (nur ausgeblendet). */
export function MarkdownField(props: {
  readonly name: string;
  readonly label: string;
  readonly defaultValue: string;
  readonly required?: boolean;
  readonly rows?: number;
}) {
  const t = useTranslations('homebrew.form');
  const [value, setValue] = useState(props.defaultValue);
  const [preview, setPreview] = useState(false);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={props.name}>{props.label}</Label>
        <div className="inline-flex rounded-md border p-0.5 text-xs" role="group" aria-label={props.label}>
          {[false, true].map((showPreview) => (
            <button
              key={String(showPreview)}
              type="button"
              aria-pressed={preview === showPreview}
              onClick={() => setPreview(showPreview)}
              className={cn(
                'rounded px-2 py-0.5 text-muted-foreground',
                preview === showPreview && 'bg-secondary text-secondary-foreground',
              )}
            >
              {showPreview ? t('preview') : t('write')}
            </button>
          ))}
        </div>
      </div>
      <Textarea
        id={props.name}
        name={props.name}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        required={props.required}
        rows={props.rows ?? 6}
        maxLength={20_000}
        className={cn('font-mono text-sm', preview && 'hidden')}
      />
      {preview && (
        <div className="min-h-24 rounded-md border bg-background/40 p-3">
          {value.trim() === '' ? (
            <p className="text-sm text-muted-foreground">{t('emptyPreview')}</p>
          ) : (
            <Markdown className="prose-sm">{value}</Markdown>
          )}
        </div>
      )}
      <p className="text-xs text-muted-foreground">{t('markdownHint')}</p>
    </div>
  );
}
