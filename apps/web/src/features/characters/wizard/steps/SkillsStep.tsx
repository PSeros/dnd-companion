import { type ResolvedBuild, type Skill, SKILLS } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { abilitiesText } from '../../../compendium/presenters/characterOptionLabels';
import { withClassSkills, withExtraSkills } from '../wizardDraft';
import { FeatureChoices } from './ClassStep';
import { ToggleChip } from './ToggleChip';
import type { StepProps } from './stepProps';

const toggle = (list: readonly Skill[], skill: Skill) =>
  list.includes(skill) ? list.filter((other) => other !== skill) : [...list, skill];

/** Was die Klasse zur Wahl stellt – ohne die Fertigkeiten, die der Hintergrund schon gibt */
function classChoice(resolved: ResolvedBuild) {
  const characterClass = resolved.classes[0]?.characterClass ?? null;
  const fromBackground = resolved.background?.skillProficiencies ?? [];
  const options = (characterClass?.skillChoice.options ?? []).filter((skill) => !fromBackground.includes(skill));
  return {
    characterClass,
    fromBackground,
    options,
    count: Math.min(characterClass?.skillChoice.count ?? 0, options.length),
  };
}

export function SkillsStep({ draft, resolved, spellOptions, onChange }: StepProps) {
  const t = useTranslations();
  const { characterClass, fromBackground, options, count } = classChoice(resolved);
  const { classSkills, extraSkills } = draft.build;
  const taken = new Set([...fromBackground, ...classSkills]);
  return (
    <div className="space-y-8">
      {characterClass !== null && (
        <p className="text-sm">
          <span className="text-muted-foreground">{t('characterClasses.savingThrows')}: </span>
          {abilitiesText(characterClass.savingThrows, t)}
        </p>
      )}
      {fromBackground.length > 0 && (
        <SkillGroup legend={t('characters.wizard.backgroundSkills')}>
          {fromBackground.map((skill) => (
            <ToggleChip key={skill} label={t(`skills.${skill}`)} checked disabled onToggle={() => undefined} />
          ))}
        </SkillGroup>
      )}
      {characterClass !== null && (
        <SkillGroup legend={t('characters.wizard.classSkills', { count, chosen: classSkills.length })}>
          {options.map((skill) => (
            <ToggleChip
              key={skill}
              label={t(`skills.${skill}`)}
              checked={classSkills.includes(skill)}
              disabled={!classSkills.includes(skill) && classSkills.length >= count}
              onToggle={() => onChange(withClassSkills(draft, toggle(classSkills, skill)))}
            />
          ))}
        </SkillGroup>
      )}
      <FeatureChoices draft={draft} resolved={resolved} spellOptions={spellOptions} onChange={onChange} expertise />
      <details className="rounded-xl border bg-card p-4" open={extraSkills.length > 0}>
        <summary className="cursor-pointer font-medium">{t('characters.wizard.extraSkills')}</summary>
        <p className="mt-2 text-sm text-muted-foreground">{t('characters.wizard.extraSkillsHint')}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SKILLS.filter((skill) => !taken.has(skill)).map((skill) => (
            <ToggleChip
              key={skill}
              label={t(`skills.${skill}`)}
              checked={extraSkills.includes(skill)}
              onToggle={() => onChange(withExtraSkills(draft, toggle(extraSkills, skill)))}
            />
          ))}
        </div>
      </details>
    </div>
  );
}

function SkillGroup({ legend, children }: { readonly legend: string; readonly children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <legend className="font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}
