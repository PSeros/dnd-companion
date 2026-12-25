'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { importEncounterAction } from '../actions';
import { ImportDialog } from './ImportDialog';
import { IMPORT_LABEL, ImportForm, useImportDraft } from './ImportForm';
import { ENCOUNTER_TEMPLATE } from './importTemplate';

/** Einen Kampf aus JSON anlegen: einfügen oder Datei wählen, Vorschau prüfen, anlegen */
export function EncounterImportDialog({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('combat.import');
  return (
    <ImportDialog title={t('title')}>
      {(close) => <NewEncounterForm campaignId={campaignId} onCancel={close} />}
    </ImportDialog>
  );
}

function NewEncounterForm(props: { readonly campaignId: string; readonly onCancel: () => void }) {
  const t = useTranslations('combat');
  const draft = useImportDraft(props.campaignId);
  const [name, setName] = useState<string | null>(null);
  const nameValue = name ?? (draft.check?.ok === true ? draft.check.name : null) ?? '';
  return (
    <ImportForm
      draft={draft}
      template={ENCOUNTER_TEMPLATE}
      submitLabel={t('import.create')}
      onSubmit={() => importEncounterAction(props.campaignId, draft.text, nameValue)}
      onCancel={props.onCancel}
    >
      <Label htmlFor="import-name" className={IMPORT_LABEL}>
        {t('saved.newName')}
      </Label>
      <Input
        id="import-name"
        value={nameValue}
        maxLength={80}
        onChange={(event) => setName(event.target.value)}
        className="h-11"
      />
    </ImportForm>
  );
}
