'use client';

import { Camera, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ChangeEvent, startTransition, useActionState } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { removePortraitAction, setPortraitAction } from '../actions';
import { shrinkForUpload } from './shrinkForUpload';

const FOCUS_RING = 'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring';

/** Bild wählen lädt sofort hoch, vorher im Browser verkleinert; ein eigenes Absenden braucht es nicht. */
function PortraitPicker(props: { readonly characterId: string; readonly label: string; readonly className: string }) {
  const t = useTranslations('characters.sheet');
  const [state, uploadAction, uploading] = useActionState(
    setPortraitAction.bind(null, props.characterId),
    IDLE_FORM_STATE,
  );
  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file === undefined) {
      return;
    }
    const formData = new FormData();
    formData.set('portrait', await shrinkForUpload(file));
    startTransition(() => uploadAction(formData));
  };
  return (
    <>
      <label className={props.className}>
        <Camera aria-hidden className="size-3.5" />
        {uploading ? t('portraitUploading') : props.label}
        <input
          type="file"
          name="portrait"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          disabled={uploading}
          onChange={(event) => void upload(event)}
        />
      </label>
      <FormError state={state} />
    </>
  );
}

/** Auf der Karte, solange es noch kein Bild gibt */
export function PortraitUpload({ characterId }: { readonly characterId: string }) {
  const t = useTranslations('characters.sheet');
  return (
    <div className="flex max-w-64 flex-col items-end gap-2">
      <PortraitPicker
        characterId={characterId}
        label={t('portraitUpload')}
        className={cn(
          'inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-buff-border bg-background/90 px-3 text-xs text-buff-foreground transition-colors hover:border-primary',
          FOCUS_RING,
        )}
      />
    </div>
  );
}

export function PortraitSettings({ characterId }: { readonly characterId: string }) {
  const t = useTranslations('characters.sheet');
  const [state, removeAction, removing] = useActionState(removePortraitAction.bind(null, characterId), IDLE_FORM_STATE);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <PortraitPicker
        characterId={characterId}
        label={t('portraitChange')}
        className={cn(buttonVariants({ size: 'sm', variant: 'outline' }), 'cursor-pointer', FOCUS_RING)}
      />
      <form action={removeAction}>
        <Button type="submit" size="sm" variant="ghost" disabled={removing} className="text-muted-foreground">
          <Trash2 aria-hidden />
          {t('portraitRemove')}
        </Button>
      </form>
      <FormError state={state} />
    </div>
  );
}
