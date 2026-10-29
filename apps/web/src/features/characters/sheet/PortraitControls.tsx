'use client';

import { Camera, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ChangeEvent, startTransition, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { removePortraitAction, setPortraitAction } from '../actions';
import { shrinkForUpload } from './shrinkForUpload';

/** Bild wählen lädt sofort hoch, vorher im Browser verkleinert; ein eigenes Absenden braucht es nicht. */
export function PortraitControls({
  characterId,
  hasPortrait,
}: {
  readonly characterId: string;
  readonly hasPortrait: boolean;
}) {
  const t = useTranslations('characters.sheet');
  const [state, uploadAction, uploading] = useActionState(setPortraitAction.bind(null, characterId), IDLE_FORM_STATE);
  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file === undefined) {
      return;
    }
    const formData = new FormData();
    formData.set('portrait', await shrinkForUpload(file));
    startTransition(() => uploadAction(formData));
  };
  const [removeState, removeAction, removing] = useActionState(
    removePortraitAction.bind(null, characterId),
    IDLE_FORM_STATE,
  );
  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex gap-2">
        <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-buff-border bg-background/90 px-3 text-xs text-buff-foreground transition-colors hover:border-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
          <Camera aria-hidden className="size-3.5" />
          {uploading ? t('portraitUploading') : hasPortrait ? t('portraitChange') : t('portraitUpload')}
          <input
            type="file"
            name="portrait"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={uploading}
            onChange={(event) => void upload(event)}
          />
        </label>
        {hasPortrait && (
          <form action={removeAction}>
            <Button
              type="submit"
              size="icon-sm"
              variant="outline"
              disabled={removing}
              aria-label={t('portraitRemove')}
              className="rounded-full bg-background/90"
            >
              <Trash2 aria-hidden />
            </Button>
          </form>
        )}
      </div>
      <div className="max-w-64">
        <FormError state={state.status === 'error' ? state : removeState} />
      </div>
    </div>
  );
}
