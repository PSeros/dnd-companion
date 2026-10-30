'use client';

import type { CustomAdjustment } from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { EditableOnly } from '../sheet/SheetAccess';
import { addAdjustmentAction, removeAdjustmentAction } from './actions';
import { ADJUSTMENT_TARGETS, adjustmentText } from './adjustmentTargets';

/** Was die App nicht selbst rechnet: eigene, dauerhafte Boni mit Quelle */
export function AdjustmentsSection(props: {
  readonly characterId: string;
  readonly adjustments: readonly CustomAdjustment[];
}) {
  const t = useTranslations();
  return (
    <section aria-labelledby="adjustments" className="space-y-3 rounded-2xl border bg-card p-4">
      <h2 id="adjustments" className="text-lg font-semibold">
        {t('characters.adjustments.title')}
      </h2>
      {props.adjustments.length > 0 && (
        <ul className="divide-y">
          {props.adjustments.map((adjustment) => (
            <li key={adjustment.id} className="flex items-center justify-between gap-3 py-2 text-sm">
              <span>
                <span className="font-medium text-heading">{adjustment.name}</span>{' '}
                <span className="text-buff-foreground">{adjustmentText(adjustment.change, t)}</span>
              </span>
              <EditableOnly>
                <RemoveButton characterId={props.characterId} adjustment={adjustment} />
              </EditableOnly>
            </li>
          ))}
        </ul>
      )}
      <EditableOnly>
        <AddForm characterId={props.characterId} />
      </EditableOnly>
    </section>
  );
}

function RemoveButton(props: { readonly characterId: string; readonly adjustment: CustomAdjustment }) {
  const t = useTranslations('characters.adjustments');
  const [pending, startTransition] = useTransition();
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={t('remove', { name: props.adjustment.name })}
      disabled={pending}
      onClick={() =>
        startTransition(async () => void (await removeAdjustmentAction(props.characterId, props.adjustment.id)))
      }
    >
      <X aria-hidden />
    </Button>
  );
}

function AddForm({ characterId }: { readonly characterId: string }) {
  const t = useTranslations('characters.adjustments');
  const [state, formAction, pending] = useActionState(addAdjustmentAction.bind(null, characterId), IDLE_FORM_STATE);
  return (
    <form action={formAction} className="flex flex-wrap items-end gap-2">
      <label className="flex min-w-40 flex-[2_1_10rem] flex-col gap-1 text-xs text-muted-foreground">
        {t('name')}
        <Input name="name" required maxLength={80} placeholder={t('namePlaceholder')} />
      </label>
      <label className="flex flex-[1_1_8rem] flex-col gap-1 text-xs text-muted-foreground">
        {t('target')}
        <select
          name="target"
          className="h-9 rounded-md border border-input bg-transparent px-2 text-sm text-foreground"
          defaultValue="armorClass"
        >
          {ADJUSTMENT_TARGETS.map((target) => (
            <option key={target} value={target}>
              {t(`targets.${target}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="flex w-20 flex-col gap-1 text-xs text-muted-foreground">
        {t('value')}
        <Input name="value" type="number" required min={-30} max={30} defaultValue={1} />
      </label>
      <Button type="submit" variant="outline" disabled={pending}>
        <Plus aria-hidden />
        {t('add')}
      </Button>
      {state.status === 'error' && (
        <p role="alert" className="w-full text-xs text-destructive">
          {state.message}
        </p>
      )}
    </form>
  );
}
