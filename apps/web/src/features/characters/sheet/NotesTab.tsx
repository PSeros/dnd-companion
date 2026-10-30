'use client';

import { CHARACTER_NOTE_FIELDS, type CharacterNotes, MAX_NOTE_LENGTH } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { updateNotesAction } from '../actions';
import { useSheetEditable } from './SheetAccess';

/** Persönlichkeit nach dem Hintergrund in vier Feldern, darunter freie Notizen */
export function NotesTab({ characterId, notes }: { readonly characterId: string; readonly notes: CharacterNotes }) {
  const t = useTranslations('characters.sheet');
  const [state, formAction, pending] = useActionState(updateNotesAction.bind(null, characterId), IDLE_FORM_STATE);
  const editable = useSheetEditable();
  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      {CHARACTER_NOTE_FIELDS.map((field) => (
        <div key={field} className={field === 'notes' ? 'space-y-1.5 sm:col-span-2' : 'space-y-1.5'}>
          <Label htmlFor={`note-${field}`}>{t(`notes.${field}`)}</Label>
          <Textarea
            id={`note-${field}`}
            name={field}
            defaultValue={notes[field]}
            maxLength={MAX_NOTE_LENGTH}
            rows={field === 'notes' ? 8 : 3}
            readOnly={!editable}
          />
        </div>
      ))}
      {editable && (
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button type="submit" disabled={pending}>
            {t('saveNotes')}
          </Button>
          <FormSuccess state={state} />
          <FormError state={state} />
        </div>
      )}
    </form>
  );
}
