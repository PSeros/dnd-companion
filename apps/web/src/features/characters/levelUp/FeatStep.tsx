'use client';

import {
  ABILITIES,
  type Ability,
  characterLevelOf,
  featAbilityOptions,
  featIncreases,
  featScoreCap,
  finalAbilityScores,
  type LevelFeat,
} from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { cn } from '@/lib/utils';
import { type FeatOption, featChoices, unmetPrerequisite } from './featOptions';
import type { LevelUpStepProps } from './levelUpInput';
import { toggledAbility, withFeat } from './levelUpDraft';

const ASI_SLUG = 'attributswerterhoehung';

/** Links die Talente mit der Attributswerterhöhung zuerst, rechts das gewählte mit seinen Attributen */
export function FeatStep(props: LevelUpStepProps) {
  const t = useTranslations();
  const { input, resolved, draft, comparison, onChange } = props;
  const grant = comparison.demands.feat ?? 'abilityScoreImprovement';
  const scores = finalAbilityScores(resolved);
  const abilityNames = Object.fromEntries(ABILITIES.map((ability) => [ability, t(`attributes.${ability}`)])) as Record<
    Ability,
    string
  >;
  const context = { scores, level: characterLevelOf(resolved.build) + 1, abilityNames };
  const feat = draft.levelUp.feat;
  const selected = feat?.kind === 'feat' ? input.feats.find((option) => option.id === feat.id) : undefined;
  return (
    <div className="flex flex-wrap items-start gap-4">
      <ul
        aria-label={t('characters.levelUp.steps.feat')}
        className="w-full space-y-1 rounded-2xl border bg-card p-2 sm:w-64"
      >
        <FeatButton
          name={t('characters.levelUp.abilityScoreImprovement')}
          note={null}
          selected={feat?.kind === 'abilityScoreImprovement'}
          onSelect={() => onChange(withFeat(draft, { kind: 'abilityScoreImprovement', abilities: [] }))}
        />
        {featChoices(input.feats, { edition: input.character.edition, grant }).map((option) => (
          <FeatButton
            key={option.id}
            name={option.name}
            note={featNote(option.prerequisite, unmetPrerequisite(option.prerequisite, context), t)}
            selected={feat?.kind === 'feat' && feat.id === option.id}
            onSelect={() => onChange(withFeat(draft, featOf(option)))}
          />
        ))}
      </ul>
      <div className="min-w-0 flex-[1_1_20rem] space-y-5 rounded-2xl border bg-card p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        {feat === null ? (
          <p className="text-muted-foreground">{t('characters.levelUp.chooseFeat')}</p>
        ) : (
          <>
            <FeatDescription feat={feat} selected={selected} feats={input.feats} />
            <AbilityTiles
              {...props}
              feat={feat}
              cap={featScoreCap(feat, grant)}
              options={featAbilityOptions(feat, input.feats)}
            />
          </>
        )}
      </div>
    </div>
  );
}

/** Ein Talent mit nur einem Attribut (Schwer gerüstet: Stärke) hebt es gleich mit. */
function featOf(option: FeatOption): LevelFeat {
  const [only] = option.abilityIncrease;
  const ability = option.abilityIncrease.length === 1 && only !== undefined ? only : null;
  return { kind: 'feat', id: option.id, name: option.name, ability };
}

/** Unerfüllte Voraussetzungen sperren nicht: Die Spielleitung darf Ausnahmen erlauben. */
interface FeatNote {
  readonly text: string;
  readonly unmet: boolean;
}

function FeatButton(props: {
  readonly name: string;
  readonly note: FeatNote | null;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={props.selected}
        onClick={props.onSelect}
        className={cn(
          'flex w-full flex-col items-start gap-0.5 rounded-xl border border-transparent px-3.5 py-2.5 text-left transition-colors',
          props.selected ? 'border-primary bg-secondary' : 'hover:bg-accent',
        )}
      >
        <span className="font-semibold text-heading">{props.name}</span>
        {props.note !== null && (
          <span className={cn('text-xs', props.note.unmet ? 'text-condition-foreground' : 'text-muted-foreground')}>
            {props.note.text}
          </span>
        )}
      </button>
    </li>
  );
}

function FeatDescription(props: {
  readonly feat: LevelFeat;
  readonly selected: FeatOption | undefined;
  readonly feats: readonly FeatOption[];
}) {
  const t = useTranslations('characters.levelUp');
  const improvement = props.feats.find((option) => option.slug === ASI_SLUG);
  const name = props.feat.kind === 'feat' ? props.feat.name : t('abilityScoreImprovement');
  const description =
    props.feat.kind === 'feat'
      ? (props.selected?.description ?? '')
      : (improvement?.description ?? t('asiDescription'));
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold">{name}</h2>
      <Markdown className="prose-sm">{description}</Markdown>
    </div>
  );
}

/**
 * Attribute anklicken: bei der Attributswerterhöhung eins (+2) oder zwei (je +1), bei Talenten eins (+1) von denen, die
 * das Talent nennt; Talente ohne Erhöhung zeigen keine.
 */
function AbilityTiles(
  props: LevelUpStepProps & {
    readonly feat: LevelFeat;
    readonly cap: number;
    readonly options: readonly Ability[];
  },
) {
  const t = useTranslations();
  const { feat, draft, resolved, onChange } = props;
  const scores = finalAbilityScores(resolved);
  const chosen = feat.kind === 'feat' ? (feat.ability === null ? [] : [feat.ability]) : feat.abilities;
  const limit = feat.kind === 'feat' ? 1 : 2;
  const increases = new Map(featIncreases(feat));
  const over = chosen.some((ability) => scores[ability] + (increases.get(ability) ?? 0) > props.cap);
  if (props.options.length === 0) {
    return null;
  }
  return (
    <section aria-label={t('characters.levelUp.abilities')} className="space-y-3">
      {feat.kind === 'feat' && (
        <h3 className="font-sans text-sm text-muted-foreground">{t('characters.levelUp.featAbility')}</h3>
      )}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {props.options.map((ability) => {
          const selected = chosen.includes(ability);
          const increase = increases.get(ability) ?? 0;
          const blocked = !selected && (chosen.length >= limit || scores[ability] >= props.cap);
          return (
            <button
              key={ability}
              type="button"
              aria-pressed={selected}
              disabled={blocked}
              onClick={() => onChange(withFeat(draft, toggledAbility(feat, ability)))}
              className={cn(
                'flex min-h-20 flex-col items-center justify-center gap-0.5 rounded-xl border bg-background transition-colors disabled:opacity-40',
                selected ? 'border-primary bg-secondary' : 'enabled:hover:border-primary/50',
              )}
            >
              <span className={cn('text-xs', selected ? 'text-buff-foreground' : 'text-muted-foreground')}>
                {t(`attributes.${ability}`)}
                {selected && ` +${increase}`}
              </span>
              <span className={cn('text-xl font-semibold', selected ? 'text-buff-foreground' : 'text-heading')}>
                {selected ? `${scores[ability]} → ${scores[ability] + increase}` : scores[ability]}
              </span>
            </button>
          );
        })}
      </div>
      {over && (
        <p role="alert" className="text-sm text-destructive">
          {t('characters.levelUp.scoreCap', { cap: props.cap })}
        </p>
      )}
    </section>
  );
}

type Translate = ReturnType<typeof useTranslations>;

function featNote(
  prerequisite: string | null,
  unmet: ReturnType<typeof unmetPrerequisite>,
  t: Translate,
): FeatNote | null {
  if (unmet !== null) {
    return { text: t('characters.levelUp.unmetFeat', { requirement: requirementText(unmet, t) }), unmet: true };
  }
  return prerequisite === null ? null : { text: prerequisite, unmet: false };
}

function requirementText(unmet: NonNullable<ReturnType<typeof unmetPrerequisite>>, t: Translate): string {
  if (unmet.kind === 'level') {
    return t('characters.levelUp.requiresLevel', { level: unmet.level });
  }
  const abilities = unmet.abilities.map((ability) => t(`characters.abilityShort.${ability}`)).join(' / ');
  return t('characters.levelUp.requires', { requirement: `${abilities} ${unmet.minimum}` });
}
