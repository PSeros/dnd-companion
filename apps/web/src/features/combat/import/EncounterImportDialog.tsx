'use client';

import { Check, CircleAlert, Copy, EyeOff, FileUp, Heart, Link2Off, Plus, Shield } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { checkEncounterImportAction, importEncounterAction } from '../actions';
import { textButton } from '../controlStyles';
import type { ImportCheck } from './encounterFile';
import { MAX_FILE_LENGTH } from './fileLimits';
import { IMPORT_TEMPLATE } from './importTemplate';
import { type ImportPreview, importPreviewOf, type PreviewRow } from './importPreviewPresenter';

/** Kurz warten, bis das Einfügen oder Tippen vorbei ist, statt bei jedem Zeichen zu prüfen */
const CHECK_DELAY_MS = 400;
const COPIED_MS = 2000;
const LABEL = 'text-xs font-semibold tracking-wider text-muted-foreground uppercase';

/** Einen Kampf aus JSON anlegen: einfügen oder Datei wählen, Vorschau prüfen, anlegen */
export function EncounterImportDialog({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('combat.import');
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={textButton('neutral')}>
        <FileUp aria-hidden className="size-4" />
        {t('open')}
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="flex max-h-[92vh] flex-col gap-5 overflow-y-auto sm:max-w-5xl"
      >
        <DialogTitle className="font-display text-xl">{t('title')}</DialogTitle>
        <ImportForm campaignId={campaignId} onCancel={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function ImportForm(props: { readonly campaignId: string; readonly onCancel: () => void }) {
  const t = useTranslations();
  const [text, setText] = useState('');
  const [name, setName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const check = useImportCheck(props.campaignId, text);
  const preview = importPreviewOf(check, t);
  const nameValue = name ?? (check?.ok === true ? check.name : null) ?? '';
  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const state = await importEncounterAction(props.campaignId, text, nameValue);
          setError(state.status === 'error' ? state.message : null);
        });
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <JsonField text={text} onText={setText} onError={setError} />
        <div className="flex min-w-0 flex-col gap-2.5">
          <Label htmlFor="import-name" className={LABEL}>
            {t('combat.saved.newName')}
          </Label>
          <Input
            id="import-name"
            value={nameValue}
            maxLength={80}
            onChange={(event) => setName(event.target.value)}
            className="h-11"
          />
          <PreviewList preview={preview} />
        </div>
      </div>
      {error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
        <Button type="button" variant="ghost" className="h-11" onClick={props.onCancel}>
          {t('combat.cancel')}
        </Button>
        <Button type="submit" className="h-11" disabled={!preview.canCreate || pending}>
          <Plus aria-hidden />
          {t('combat.import.create')}
        </Button>
      </div>
    </form>
  );
}

/** Die Vorschau zur zuletzt geprüften Fassung; ein leeres Feld hat keine. */
function useImportCheck(campaignId: string, text: string): ImportCheck | null {
  const [check, setCheck] = useState<ImportCheck | null>(null);
  useEffect(() => {
    if (text.trim() === '') {
      return undefined;
    }
    let current = true;
    const timeout = setTimeout(() => {
      // Scheitert die Anfrage, bleibt die letzte Vorschau stehen; „Kampf anlegen“ prüft ohnehin noch einmal.
      checkEncounterImportAction(campaignId, text).then(
        (result) => {
          if (current) {
            setCheck(result);
          }
        },
        () => undefined,
      );
    }, CHECK_DELAY_MS);
    return () => {
      current = false;
      clearTimeout(timeout);
    };
  }, [campaignId, text]);
  return text.trim() === '' ? null : check;
}

function JsonField(props: {
  readonly text: string;
  readonly onText: (text: string) => void;
  readonly onError: (message: string | null) => void;
}) {
  const t = useTranslations('combat.import');
  const input = useRef<HTMLInputElement>(null);
  const readFile = async (file: File) => {
    if (file.size > MAX_FILE_LENGTH) {
      props.onError(t('errors.tooLarge'));
      return;
    }
    props.onText(await file.text());
    props.onError(null);
  };
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <Label htmlFor="import-json" className={LABEL}>
        {t('json')}
      </Label>
      <Textarea
        id="import-json"
        spellCheck={false}
        value={props.text}
        maxLength={MAX_FILE_LENGTH}
        onChange={(event) => props.onText(event.target.value)}
        className="field-sizing-fixed h-96 resize-none font-mono text-xs leading-relaxed md:text-xs"
      />
      <div className="flex flex-wrap gap-2">
        <input
          ref={input}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file !== undefined) {
              void readFile(file);
            }
          }}
        />
        <button type="button" className={textButton('neutral')} onClick={() => input.current?.click()}>
          <FileUp aria-hidden className="size-4" />
          {t('chooseFile')}
        </button>
        <CopyTemplateButton />
      </div>
    </div>
  );
}

function CopyTemplateButton() {
  const t = useTranslations('combat.import');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) {
      return undefined;
    }
    const timeout = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timeout);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(IMPORT_TEMPLATE);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" className={textButton('ghost')} onClick={() => void copy()}>
      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      {copied ? t('copied') : t('copyTemplate')}
    </button>
  );
}

function PreviewList({ preview }: { readonly preview: ImportPreview }) {
  const t = useTranslations('combat.import');
  if (preview.error !== null) {
    return (
      <p
        role="alert"
        className="mt-1.5 flex items-center gap-2 rounded-xl border border-condition-border bg-condition px-3 py-2.5 text-sm text-condition-foreground"
      >
        <CircleAlert aria-hidden className="size-4 shrink-0" />
        {preview.error}
      </p>
    );
  }
  if (preview.rows.length === 0) {
    return null;
  }
  return (
    <>
      <span className={cn(LABEL, 'pt-1.5')}>{t('preview')}</span>
      <ul aria-label={t('preview')} className="flex flex-col gap-2">
        {preview.rows.map((row) =>
          row.kind === 'foe' ? <FoeRow key={row.key} row={row} /> : <ProblemRow key={row.key} row={row} />,
        )}
      </ul>
    </>
  );
}

function FoeRow({ row }: { readonly row: Extract<PreviewRow, { kind: 'foe' }> }) {
  const t = useTranslations('combat');
  return (
    <li className="flex flex-col gap-2 rounded-xl border bg-card px-3 py-2.5">
      <span className="flex flex-wrap items-center gap-2.5">
        <span className="min-w-8 font-bold text-secondary-foreground tabular-nums">{row.count}</span>
        <span className="flex min-w-0 flex-1 basis-28 items-center gap-1.5 font-semibold text-heading">
          {row.name}
          {row.hidden && <EyeOff role="img" aria-label={t('hidden')} className="size-4 text-muted-foreground" />}
          {row.individualInitiative && (
            <Link2Off
              role="img"
              aria-label={t('setup.individualInitiative')}
              className="size-4 text-muted-foreground"
            />
          )}
        </span>
        <span
          className={cn(
            'rounded-full border px-2 py-0.5 text-xs',
            row.custom ? 'border-buff-border bg-buff text-buff-foreground' : 'text-muted-foreground',
          )}
        >
          {row.source}
        </span>
        <span className="flex items-center gap-3 tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Shield aria-hidden className="size-4 text-muted-foreground" />
            <span className="sr-only">{t('armorClass')}</span>
            {row.armorClass}
          </span>
          <span className="inline-flex items-center gap-1">
            <Heart aria-hidden className="size-4 text-muted-foreground" />
            <span className="sr-only">{t('hitPoints')}</span>
            {row.hitPoints}
          </span>
          <span className="text-muted-foreground">{row.challenge}</span>
        </span>
      </span>
      {row.attacks.map((attack, index) => (
        <span key={`${index}-${attack.name}`} className="flex flex-wrap items-center gap-1.5 pl-10 text-sm">
          <span className="font-semibold text-heading">{attack.name}</span>
          <span className="rounded-md border border-buff-border bg-secondary px-2 py-px text-xs font-semibold text-secondary-foreground">
            {attack.bonus}
          </span>
          <span className="rounded-md border px-2 py-px text-xs">{attack.reach}</span>
          {attack.damage.map((damage) => (
            <span
              key={damage}
              className="rounded-md border border-condition-border bg-condition px-2 py-px text-xs text-condition-foreground"
            >
              {damage}
            </span>
          ))}
        </span>
      ))}
    </li>
  );
}

function ProblemRow({ row }: { readonly row: Extract<PreviewRow, { kind: 'problem' }> }) {
  return (
    <li className="flex flex-wrap items-center gap-2.5 rounded-xl border border-condition-border bg-condition px-3 py-2.5 text-condition-foreground">
      <CircleAlert aria-hidden className="size-4 shrink-0" />
      <span className="min-w-0 flex-1 basis-28 font-semibold">{row.name}</span>
      <span className="text-sm">{row.message}</span>
    </li>
  );
}
