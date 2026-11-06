'use client';

import { Camera, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ChangeEvent, startTransition, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { shrinkForUpload } from '../../characters/sheet/shrinkForUpload';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { removeWikiPageImageAction, setWikiPageImageAction } from '../actions';
import { WikiImage } from './WikiImage';

/** Bild wählen lädt sofort hoch, unabhängig vom Speichern des Textes. */
export function WikiImageControls(props: {
  readonly campaignId: string;
  readonly pageId: string;
  readonly imageVersion: number | null;
  readonly alt: string;
}) {
  const t = useTranslations('wiki.image');
  const target = { campaignId: props.campaignId, pageId: props.pageId };
  const [state, uploadAction, uploading] = useActionState(setWikiPageImageAction.bind(null, target), IDLE_FORM_STATE);
  const [removeState, removeAction, removing] = useActionState(
    removeWikiPageImageAction.bind(null, target),
    IDLE_FORM_STATE,
  );
  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file === undefined) {
      return;
    }
    const formData = new FormData();
    formData.set('image', await shrinkForUpload(file));
    startTransition(() => uploadAction(formData));
  };
  const hasImage = props.imageVersion !== null;
  return (
    <div className="flex flex-col gap-2">
      <WikiImage campaignId={props.campaignId} pageId={props.pageId} version={props.imageVersion} alt={props.alt} />
      <div className="flex items-center gap-2">
        <label className="inline-flex min-h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 text-sm transition-colors hover:border-primary hover:text-secondary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
          <Camera aria-hidden className="size-4" />
          {uploading ? t('uploading') : hasImage ? t('change') : t('upload')}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={uploading}
            onChange={(event) => void upload(event)}
          />
        </label>
        {hasImage && (
          <form action={removeAction}>
            <Button type="submit" size="icon" variant="outline" disabled={removing} aria-label={t('remove')}>
              <Trash2 aria-hidden />
            </Button>
          </form>
        )}
      </div>
      <FormError state={state.status === 'error' ? state : removeState} />
    </div>
  );
}
