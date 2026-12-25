'use client';

import { useTranslations } from 'next-intl';
import { importFoesAction } from '../actions';
import { ImportDialog } from './ImportDialog';
import { ImportForm, useImportDraft } from './ImportForm';
import { FOES_TEMPLATE } from './importTemplate';

interface ImportTarget {
  readonly campaignId: string;
  readonly encounterId: string;
}

/** Gegner aus JSON in den laufenden Kampf holen, auch eigene Wertekästen */
export function FoeImportDialog({ target }: { readonly target: ImportTarget }) {
  const t = useTranslations('combat.import');
  return <ImportDialog title={t('foesTitle')}>{(close) => <FoesForm target={target} onClose={close} />}</ImportDialog>;
}

function FoesForm(props: { readonly target: ImportTarget; readonly onClose: () => void }) {
  const t = useTranslations('combat');
  const draft = useImportDraft(props.target.campaignId);
  const submit = async () => {
    const state = await importFoesAction(props.target, draft.text);
    if (state.status !== 'error') {
      props.onClose();
    }
    return state;
  };
  return (
    <ImportForm
      draft={draft}
      template={FOES_TEMPLATE}
      submitLabel={t('add')}
      onSubmit={submit}
      onCancel={props.onClose}
    />
  );
}
