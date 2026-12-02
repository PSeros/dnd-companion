'use client';

import type { SavedEncounters, SavedEncounterSummary } from '@dnd/application';
import { FileDown, Pencil, Plus, Trash2 } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createEncounterAction, deleteEncounterAction } from '../actions';
import { EncounterImportDialog } from '../import/EncounterImportDialog';
import { RecallButton } from './RecallButton';
import { iconButton } from '../controlStyles';

/** Die vorbereiteten Kämpfe eines Abenteuers: bearbeiten, abrufen, wenn es so weit ist, oder löschen */
export function SavedEncounterList(props: { readonly campaignId: string; readonly saved: SavedEncounters }) {
  const t = useTranslations('combat.saved');
  const { campaignId, saved } = props;
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">{t('title')}</h1>
      <div className="flex flex-wrap items-start gap-2">
        <CreateForm campaignId={campaignId} />
        <EncounterImportDialog campaignId={campaignId} />
      </div>
      <ul aria-label={t('title')} className="flex flex-col gap-2.5">
        {saved.encounters.map((encounter) => (
          <SavedRow key={encounter.id} campaignId={campaignId} encounter={encounter} liveExists={saved.liveExists} />
        ))}
      </ul>
    </div>
  );
}

function CreateForm({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('combat.saved');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <form
      className="flex min-w-0 flex-1 basis-80 flex-wrap items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const state = await createEncounterAction(campaignId, name);
          setError(state.status === 'error' ? state.message : null);
        });
      }}
    >
      <Input
        aria-label={t('newName')}
        placeholder={t('newName')}
        value={name}
        maxLength={80}
        onChange={(event) => setName(event.target.value)}
        className="h-11 min-w-0 flex-1 basis-60"
      />
      <Button type="submit" variant="outline" className="h-11" disabled={pending}>
        <Plus aria-hidden />
        {t('create')}
      </Button>
      {error !== null && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

function SavedRow(props: {
  readonly campaignId: string;
  readonly encounter: SavedEncounterSummary;
  readonly liveExists: boolean;
}) {
  const t = useTranslations('combat.saved');
  const { campaignId, encounter } = props;
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border bg-card px-4 py-3">
      <span className="min-w-0 flex-1 basis-60">
        <span className="block truncate font-display text-lg font-semibold text-heading">{encounter.name}</span>
        <span className="block text-sm text-muted-foreground">
          {encounter.foes.length === 0
            ? t('noFoes')
            : encounter.foes.map(({ name, count }) => t('foe', { name, count })).join(' · ')}
        </span>
      </span>
      <span className="flex flex-wrap items-center gap-2">
        <DeleteButton campaignId={campaignId} encounter={encounter} />
        <a
          href={`/api/campaigns/${campaignId}/encounters/${encounter.id}/export`}
          download
          aria-label={t('export', { name: encounter.name })}
          title={t('export', { name: encounter.name })}
          className={iconButton('neutral')}
        >
          <FileDown aria-hidden className="size-4.5" />
        </a>
        <Link
          href={`/campaigns/${campaignId}/combat/${encounter.id}` as Route}
          aria-label={t('edit', { name: encounter.name })}
          className={iconButton('neutral')}
        >
          <Pencil aria-hidden className="size-4.5" />
        </Link>
        <RecallButton
          campaignId={campaignId}
          encounterId={encounter.id}
          name={encounter.name}
          disabled={props.liveExists}
        />
      </span>
    </li>
  );
}

/** Zweistufig: Eine Vorbereitung kostet Zeit, ein Verklicken soll sie nicht löschen. */
function DeleteButton(props: { readonly campaignId: string; readonly encounter: SavedEncounterSummary }) {
  const t = useTranslations('combat');
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  if (!confirming) {
    return (
      <button
        type="button"
        aria-label={t('saved.delete', { name: props.encounter.name })}
        onClick={() => setConfirming(true)}
        className={iconButton('ghost')}
      >
        <Trash2 aria-hidden className="size-4.5" />
      </button>
    );
  }
  return (
    <span className="flex items-center gap-1.5">
      <Button
        variant="destructive"
        className="h-11"
        disabled={pending}
        onClick={() =>
          startTransition(() => deleteEncounterAction(props.campaignId, props.encounter.id).then(() => undefined))
        }
      >
        {t('saved.confirmDelete')}
      </Button>
      <Button variant="ghost" className="h-11" onClick={() => setConfirming(false)}>
        {t('cancel')}
      </Button>
    </span>
  );
}
