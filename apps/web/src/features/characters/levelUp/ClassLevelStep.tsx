'use client';

import { ABILITIES, fixedHitPointsPerLevel, multiclassBlockers, type Skill, skillProficienciesOf } from '@dnd/domain';
import { Dices } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { ChoiceCard, ChoiceGrid } from '../wizard/ChoiceCard';
import { ToggleChip } from '../wizard/steps/ToggleChip';
import { signed } from '../wizard/wizardLabels';
import { rollHitPointsAction } from './actions';
import type { LevelUpStepProps } from './levelUpInput';
import { HIT_POINT_MODES, withHitPointMode, withHitPointRoll, withSkills, withTarget } from './levelUpDraft';

/** Welche Klasse aufsteigt (oder neu dazukommt) und wie viele Trefferpunkte die Stufe bringt */
export function ClassLevelStep(props: LevelUpStepProps) {
  return (
    <div className="space-y-8">
      <OwnClasses {...props} />
      <NewClasses {...props} />
      {props.comparison.demands.skillChoice !== null && <MulticlassSkill {...props} />}
      <HitPoints {...props} />
    </div>
  );
}

function OwnClasses({ resolved, draft, onChange }: LevelUpStepProps) {
  const t = useTranslations('characters.levelUp');
  const { target } = draft.levelUp;
  return (
    <section aria-labelledby="own-classes" className="space-y-3">
      <h2 id="own-classes" className="text-lg font-semibold">
        {t('ownClasses')}
      </h2>
      <ChoiceGrid label={t('ownClasses')}>
        {resolved.classes.map((levels, index) => (
          <ChoiceCard
            key={`${levels.characterClass?.name ?? index}`}
            title={t('classStep', {
              name: levels.characterClass?.name ?? '–',
              from: levels.level,
              to: levels.level + 1,
            })}
            selected={target.kind === 'existing' && target.index === index}
            disabled={levels.characterClass === null}
            onSelect={() => onChange(withTarget({ kind: 'existing', index }))}
          >
            {levels.subclass ?? undefined}
          </ChoiceCard>
        ))}
      </ChoiceGrid>
    </section>
  );
}

/** Weitere Klassen; ohne die nötigen Hauptattribute (13) gesperrt, mit dem fehlenden Wert als Grund */
function NewClasses({ input, resolved, draft, onChange }: LevelUpStepProps) {
  const t = useTranslations('characters');
  const { catalog } = input.options;
  const { target } = draft.levelUp;
  const taken = new Set(
    resolved.build.classes.flatMap(({ characterClass }) =>
      characterClass.source === 'compendium' ? [characterClass.id] : [],
    ),
  );
  return (
    <section aria-labelledby="add-class" className="space-y-3">
      <h2 id="add-class" className="text-lg font-semibold">
        {t('levelUp.addClass')}
      </h2>
      <ChoiceGrid label={t('levelUp.addClass')} className="grid-cols-2">
        {catalog.classes
          .filter((entry) => !taken.has(entry.id))
          .map((entry) => ({
            entry,
            missing: new Set(multiclassBlockers(resolved, entry.id, catalog).flatMap(({ abilities }) => abilities)),
          }))
          .sort((a, b) => Number(a.missing.size > 0) - Number(b.missing.size > 0))
          .map(({ entry, missing }) => {
            const requirement = ABILITIES.filter((ability) => missing.has(ability))
              .map((ability) => `${t(`abilityShort.${ability}`)} 13`)
              .join(', ');
            return (
              <ChoiceCard
                key={entry.id}
                title={entry.name}
                selected={target.kind === 'new' && target.id === entry.id}
                disabled={missing.size > 0}
                onSelect={() => onChange(withTarget({ kind: 'new', id: entry.id, name: entry.name }))}
              >
                {missing.size > 0 ? t('levelUp.requires', { requirement }) : t('levelUp.hitDie', { die: entry.hitDie })}
              </ChoiceCard>
            );
          })}
      </ChoiceGrid>
    </section>
  );
}

/** Barde, Schurke und Waldläufer bringen als weitere Klasse eine Fertigkeit mit. */
function MulticlassSkill({ resolved, draft, comparison, onChange }: LevelUpStepProps) {
  const t = useTranslations();
  const choice = comparison.demands.skillChoice;
  if (choice === null) {
    return null;
  }
  const known = new Set(skillProficienciesOf(resolved));
  const chosen = draft.levelUp.skills;
  const toggle = (skill: Skill) =>
    onChange(
      withSkills(draft, chosen.includes(skill) ? chosen.filter((other) => other !== skill) : [...chosen, skill]),
    );
  return (
    <section aria-labelledby="multiclass-skill" className="space-y-3">
      <h2 id="multiclass-skill" className="text-lg font-semibold">
        {t('characters.levelUp.skill', { count: choice.count })}
      </h2>
      <div className="flex flex-wrap gap-2">
        {choice.options
          .filter((skill) => !known.has(skill))
          .map((skill) => (
            <ToggleChip
              key={skill}
              label={t(`skills.${skill}`)}
              checked={chosen.includes(skill)}
              disabled={!chosen.includes(skill) && chosen.length >= choice.count}
              onToggle={() => toggle(skill)}
            />
          ))}
      </div>
    </section>
  );
}

/** Fester Wert, in der App gewürfelt oder mit eigenen Würfeln am Tisch */
function HitPoints({ draft, comparison, onChange }: LevelUpStepProps) {
  const t = useTranslations('characters.levelUp');
  const [rolling, startTransition] = useTransition();
  const die = comparison.demands.characterClass.hitDie;
  const { hitPointMode, levelUp } = draft;
  const before = comparison.before?.sheet.hitPoints.maximum ?? 0;
  const gained = comparison.after.sheet.hitPoints.maximum - before;
  const settled = hitPointMode === 'fixed' || levelUp.hitPointRoll !== null;
  const roll = () =>
    startTransition(async () => {
      onChange(withHitPointRoll(draft, await rollHitPointsAction(die)));
    });
  return (
    <section aria-labelledby="hit-points" className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="hit-points" className="text-lg font-semibold">
          {t('hitPoints.title')}
        </h2>
        <span className="text-buff-foreground">{settled ? signed(gained) : '–'}</span>
      </div>
      <div
        role="radiogroup"
        aria-labelledby="hit-points"
        className="grid grid-cols-3 overflow-hidden rounded-xl border"
      >
        {HIT_POINT_MODES.map((mode) => (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={hitPointMode === mode}
            onClick={() => onChange(withHitPointMode(draft, mode))}
            className={cn(
              'min-h-11 border-l px-2 text-sm first:border-l-0',
              hitPointMode === mode ? 'bg-secondary text-buff-foreground' : 'hover:bg-accent',
            )}
          >
            {t(`hitPoints.${mode}`, { fixed: fixedHitPointsPerLevel(die), die })}
          </button>
        ))}
      </div>
      {hitPointMode === 'rolled' && (
        <div className="flex items-center gap-3">
          <Button type="button" variant="outline" onClick={roll} disabled={rolling || levelUp.hitPointRoll !== null}>
            <Dices aria-hidden />
            {t('hitPoints.roll', { die })}
          </Button>
          {levelUp.hitPointRoll !== null && (
            <span className="text-sm">{t('hitPoints.rolledValue', { value: levelUp.hitPointRoll })}</span>
          )}
        </div>
      )}
      {hitPointMode === 'own' && (
        <Input
          type="number"
          inputMode="numeric"
          min={1}
          max={die}
          aria-label={t('hitPoints.ownRoll', { die })}
          placeholder={`1–${die}`}
          value={levelUp.hitPointRoll ?? ''}
          onChange={(event) => onChange(withHitPointRoll(draft, ownRoll(event.target.value, die)))}
          className="w-32"
        />
      )}
    </section>
  );
}

function ownRoll(value: string, die: number): number | null {
  const roll = Number(value);
  return Number.isInteger(roll) && roll >= 1 && roll <= die ? roll : null;
}
