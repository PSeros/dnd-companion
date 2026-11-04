'use client';

import { type CampaignRules, ENCUMBRANCE_RULES, HIT_POINT_VISIBILITIES, WILD_SHAPE_CREATURES } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { updateCampaignRulesAction } from '../actions';

/** Die SL wählt die optionalen Regeln; alle anderen sehen die Wahl. */
export function CampaignRulesForm(props: {
  readonly campaignId: string;
  readonly rules: CampaignRules;
  readonly canEdit: boolean;
}) {
  const t = useTranslations('campaignRules');
  const [state, formAction, pending] = useActionState(
    updateCampaignRulesAction.bind(null, props.campaignId),
    IDLE_FORM_STATE,
  );
  return (
    <form action={formAction} className="space-y-3 rounded-2xl border bg-card p-4 sm:p-5">
      <RuleChoice
        name="encumbrance"
        options={ENCUMBRANCE_RULES}
        current={props.rules.encumbrance}
        canEdit={props.canEdit}
      />
      <RuleChoice
        name="wildShapeCreatures"
        options={WILD_SHAPE_CREATURES}
        current={props.rules.wildShapeCreatures}
        canEdit={props.canEdit}
      />
      <RuleChoice
        name="hitPointVisibility"
        options={HIT_POINT_VISIBILITIES}
        current={props.rules.hitPointVisibility}
        canEdit={props.canEdit}
      />
      <div className="flex flex-wrap items-center gap-3">
        {props.canEdit ? (
          <Button type="submit" disabled={pending}>
            {t('save')}
          </Button>
        ) : (
          <span className="text-sm text-muted-foreground">{t('gmOnly')}</span>
        )}
        <FormSuccess state={state} />
        <FormError state={state} />
      </div>
      <p className="text-xs text-muted-foreground">{t('notYetApplied')}</p>
    </form>
  );
}

/** Eine optionale Regel mit ihren Möglichkeiten als Auswahlkarten */
function RuleChoice(props: {
  readonly name: keyof CampaignRules;
  readonly options: readonly string[];
  readonly current: string;
  readonly canEdit: boolean;
}) {
  const t = useTranslations('campaignRules');
  return (
    <fieldset disabled={!props.canEdit} className="space-y-2">
      <legend className="font-display text-lg font-semibold text-heading">{t(`${props.name}.title`)}</legend>
      {props.options.map((option) => (
        <label
          key={option}
          className={cn(
            'flex cursor-pointer items-start gap-3 rounded-xl border border-transparent p-3 has-checked:border-buff-border has-checked:bg-secondary',
            !props.canEdit && 'cursor-default',
          )}
        >
          <input
            type="radio"
            name={props.name}
            value={option}
            defaultChecked={props.current === option}
            className="mt-1 size-4 accent-primary"
          />
          <span>
            <span className="block font-medium text-heading">{t(`${props.name}.options.${option}.label`)}</span>
            <span className="block text-sm text-muted-foreground">
              {t(`${props.name}.options.${option}.description`)}
            </span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
