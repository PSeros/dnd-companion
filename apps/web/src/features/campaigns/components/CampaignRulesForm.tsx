'use client';

import { type CampaignRules, ENCUMBRANCE_RULES, HIT_POINT_VISIBILITIES, WILD_SHAPE_CREATURES } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { updateCampaignRulesAction } from '../actions';

/** Die SL wählt die optionalen Regeln. */
export function CampaignRulesForm(props: { readonly campaignId: string; readonly rules: CampaignRules }) {
  const t = useTranslations('campaignRules');
  const [state, formAction, pending] = useActionState(
    updateCampaignRulesAction.bind(null, props.campaignId),
    IDLE_FORM_STATE,
  );
  return (
    <form action={formAction} className="space-y-3 rounded-2xl border bg-card p-4 sm:p-5">
      <RuleChoice name="encumbrance" options={ENCUMBRANCE_RULES} current={props.rules.encumbrance} />
      <RuleChoice name="wildShapeCreatures" options={WILD_SHAPE_CREATURES} current={props.rules.wildShapeCreatures} />
      <RuleChoice name="hitPointVisibility" options={HIT_POINT_VISIBILITIES} current={props.rules.hitPointVisibility} />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending}>
          {t('save')}
        </Button>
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
}) {
  const t = useTranslations('campaignRules');
  return (
    <fieldset className="space-y-2">
      <legend className="font-display text-lg font-semibold text-heading">{t(`${props.name}.title`)}</legend>
      {props.options.map((option) => (
        <label
          key={option}
          className="flex cursor-pointer items-start gap-3 rounded-xl border border-transparent p-3 has-checked:border-buff-border has-checked:bg-secondary"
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
