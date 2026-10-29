import {
  ABILITIES,
  type Ability,
  ABILITY_SCORE_METHODS,
  type AbilityScoreRoll,
  finalAbilityScores,
  POINT_BUY_BUDGET,
  POINT_BUY_MAX,
  POINT_BUY_MIN,
  pointBuyCost,
  STANDARD_ARRAY,
} from '@dnd/domain';
import { Dices, Minus, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { OptionSelect } from '@/components/ui/option-select';
import { signed } from '../wizardLabels';
import { swapScore, withAbilityScoreMethod, withAbilityScores } from '../wizardDraft';
import type { StepProps } from './stepProps';

const MANUAL_MIN = 1;
const MANUAL_MAX = 30;

export function AbilitiesStep(
  props: StepProps & {
    readonly rolls: readonly AbilityScoreRoll[] | null;
    readonly onRoll: () => void;
    readonly rolling: boolean;
  },
) {
  const t = useTranslations();
  const { draft, resolved, onChange } = props;
  const method = draft.build.abilityScoreMethod;
  const base = draft.build.baseAbilityScores;
  const final = finalAbilityScores(resolved);
  return (
    <div className="space-y-6">
      <div
        role="group"
        aria-label={t('characters.wizard.method')}
        className="inline-flex flex-wrap gap-1 rounded-xl border bg-card p-1"
      >
        {ABILITY_SCORE_METHODS.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={method === value}
            onClick={() => onChange(withAbilityScoreMethod(draft, value))}
            className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground"
          >
            {t(`characters.methods.${value}`)}
          </button>
        ))}
      </div>
      <MethodHint {...props} />
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs tracking-wider text-muted-foreground uppercase">
              <th scope="col" className="px-4 py-3 font-medium">
                {t('characters.wizard.table.ability')}
              </th>
              <th scope="col" className="px-2 py-3 font-medium">
                {t('characters.wizard.table.base')}
              </th>
              <th scope="col" className="px-2 py-3 font-medium">
                {t('characters.wizard.table.bonus')}
              </th>
              <th scope="col" className="px-2 py-3 font-medium">
                {t('characters.wizard.table.total')}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {t('characters.wizard.table.modifier')}
              </th>
            </tr>
          </thead>
          <tbody>
            {ABILITIES.map((ability) => {
              const bonus = final[ability] - base[ability];
              return (
                <tr key={ability} className="border-t">
                  <th scope="row" className="px-4 py-2 text-left font-semibold text-heading">
                    {t(`attributes.${ability}`)}
                  </th>
                  <td className="px-2 py-2">
                    <ScoreControl {...props} ability={ability} />
                  </td>
                  <td className="px-2 py-2 text-buff-foreground">{bonus === 0 ? '–' : signed(bonus)}</td>
                  <td className="px-2 py-2 font-semibold text-heading tabular-nums">{final[ability]}</td>
                  <td className="px-4 py-2 tabular-nums">{signed(Math.floor((final[ability] - 10) / 2))}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MethodHint(
  props: StepProps & {
    readonly rolls: readonly AbilityScoreRoll[] | null;
    readonly onRoll: () => void;
    readonly rolling: boolean;
  },
) {
  const t = useTranslations('characters.wizard');
  const { draft } = props;
  switch (draft.build.abilityScoreMethod) {
    case 'pointBuy':
      return (
        <p role="status" className="text-sm text-muted-foreground">
          {t('pointsLeft', {
            left: POINT_BUY_BUDGET - (pointBuyCost(draft.build.baseAbilityScores) ?? 0),
            budget: POINT_BUY_BUDGET,
          })}
        </p>
      );
    case 'rolled':
      return (
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="secondary" onClick={props.onRoll} disabled={props.rolling}>
            <Dices aria-hidden />
            {props.rolls === null ? t('roll') : t('rollAgain')}
          </Button>
          {props.rolls !== null && (
            <ul aria-label={t('rolls')} className="flex flex-wrap gap-2 text-sm">
              {props.rolls.map((roll, index) => (
                <li key={index} className="rounded-lg border px-2 py-1" title={roll.faces.join(', ')}>
                  <span className="font-semibold text-heading">{roll.total}</span>{' '}
                  <span className="text-xs text-muted-foreground">({roll.faces.join(' ')})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    default:
      return <p className="text-sm text-muted-foreground">{t(`methodHint.${draft.build.abilityScoreMethod}`)}</p>;
  }
}

function ScoreControl(
  props: StepProps & { readonly ability: Ability; readonly rolls: readonly AbilityScoreRoll[] | null },
) {
  const t = useTranslations();
  const { draft, onChange, ability } = props;
  const scores = draft.build.baseAbilityScores;
  const score = scores[ability];
  const name = t(`attributes.${ability}`);
  const setScore = (value: number) => onChange(withAbilityScores(draft, { ...scores, [ability]: value }));
  switch (draft.build.abilityScoreMethod) {
    case 'pointBuy': {
      const affordable = (value: number) =>
        (pointBuyCost({ ...scores, [ability]: value }) ?? Infinity) <= POINT_BUY_BUDGET;
      return (
        <span className="inline-flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={t('characters.wizard.lower', { ability: name })}
            disabled={score <= POINT_BUY_MIN}
            onClick={() => setScore(score - 1)}
          >
            <Minus aria-hidden />
          </Button>
          <span className="w-7 text-center tabular-nums">{score}</span>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={t('characters.wizard.raise', { ability: name })}
            disabled={score >= POINT_BUY_MAX || !affordable(score + 1)}
            onClick={() => setScore(score + 1)}
          >
            <Plus aria-hidden />
          </Button>
        </span>
      );
    }
    case 'standardArray':
      return <ValueSelect {...props} name={name} values={STANDARD_ARRAY} />;
    case 'rolled':
      return props.rolls === null ? (
        <span className="text-muted-foreground">–</span>
      ) : (
        <ValueSelect {...props} name={name} values={props.rolls.map((roll) => roll.total)} />
      );
    case 'manual':
      return (
        <Input
          type="number"
          aria-label={name}
          min={MANUAL_MIN}
          max={MANUAL_MAX}
          value={score}
          onChange={(event) =>
            setScore(Math.min(MANUAL_MAX, Math.max(MANUAL_MIN, Number(event.target.value) || MANUAL_MIN)))
          }
          className="h-8 w-20"
        />
      );
  }
}

/** Eine feste Wertereihe verteilen; der gewählte Wert tauscht mit dem Attribut, das ihn bisher hatte. */
function ValueSelect(
  props: StepProps & { readonly ability: Ability; readonly name: string; readonly values: readonly number[] },
) {
  const { draft, onChange, ability } = props;
  const scores = draft.build.baseAbilityScores;
  const distinct = [...new Set(props.values)].sort((a, b) => b - a);
  return (
    <OptionSelect
      name={`score-${ability}`}
      size="sm"
      ariaLabel={props.name}
      value={String(scores[ability])}
      options={distinct.map((value) => ({ value: String(value), label: String(value) }))}
      onValueChange={(value) => onChange(withAbilityScores(draft, swapScore(scores, ability, Number(value))))}
      className="w-20"
    />
  );
}
