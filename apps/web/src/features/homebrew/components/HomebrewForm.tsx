'use client';

import type { Edition } from '@dnd/domain';
import { Save } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { createHomebrewAction, updateHomebrewAction } from '../actions';
import { emptyHomebrewContent, FIELD, type TextHomebrewContent, type TextHomebrewKind } from '../homebrewFormData';
import { FeatureFields } from './FeatureFields';
import { MarkdownField } from './MarkdownField';
import { mechanicsDraftOf } from '../mechanics/mechanicsDraft';
import { MechanicsEditor, type MechanicsOptions } from '../mechanics/MechanicsEditor';
import { SpellFields } from './SpellFields';

export type HomebrewFormTarget =
  | { readonly mode: 'create'; readonly kind: TextHomebrewKind; readonly edition: Edition }
  | { readonly mode: 'edit'; readonly id: string; readonly content: TextHomebrewContent };

/** Ein Formular für Zauber und Fähigkeiten: gemeinsame Felder oben, artspezifische dazwischen, darunter der Baukasten. */
export function HomebrewForm({
  target,
  mechanicsOptions,
}: {
  readonly target: HomebrewFormTarget;
  readonly mechanicsOptions: MechanicsOptions;
}) {
  const t = useTranslations('homebrew.form');
  const action = target.mode === 'create' ? createHomebrewAction : updateHomebrewAction.bind(null, target.id);
  const [state, formAction, pending] = useActionState(action, IDLE_FORM_STATE);
  const content = target.mode === 'create' ? emptyHomebrewContent(target.kind) : target.content;
  const common = content.kind === 'spell' ? content.spell : content.feature;
  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-6 rounded-xl border bg-card p-5 sm:p-6">
        <input type="hidden" name={FIELD.kind} value={content.kind} />
        {target.mode === 'create' && <input type="hidden" name="edition" value={target.edition} />}
        <div className="space-y-2">
          <Label htmlFor={FIELD.name}>{t('name')}</Label>
          <Input id={FIELD.name} name={FIELD.name} required maxLength={80} defaultValue={common.name} />
        </div>
        {content.kind === 'spell' ? (
          <SpellFields initial={content.spell} />
        ) : (
          <FeatureFields initial={content.feature} />
        )}
        <MarkdownField
          name={FIELD.description}
          label={t('description')}
          defaultValue={common.description}
          required
          rows={8}
        />
        {content.kind === 'spell' && (
          <MarkdownField
            name={FIELD.higherLevels}
            label={t('higherLevels')}
            defaultValue={content.spell.higherLevels ?? ''}
            rows={3}
          />
        )}
      </div>
      <MechanicsEditor owner={content.kind} initial={mechanicsDraftOf(content)} options={mechanicsOptions} />
      <FormError state={state} />
      <FormSuccess state={state} />
      <Button type="submit" disabled={pending}>
        <Save aria-hidden />
        {target.mode === 'create' ? t('create') : t('save')}
      </Button>
    </form>
  );
}
