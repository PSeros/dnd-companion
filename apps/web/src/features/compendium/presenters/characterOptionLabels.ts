import {
  ABILITIES,
  type Ability,
  type AbilityScoreIncrease,
  type ClassSpellcasting,
  type CreatureSize,
  type Skill,
  SKILLS,
  type SkillChoice,
} from '@dnd/domain';

type Translate = (key: string, values?: Record<string, string | number>) => string;

const METERS = new Intl.NumberFormat('de', { maximumFractionDigits: 1 });

/** „9 m“, „7,5 m“ */
export function speedText(meters: number): string {
  return `${METERS.format(meters)} m`;
}

/** „Stärke, Konstitution“ */
export function abilitiesText(abilities: readonly Ability[], t: Translate): string {
  return abilities.map((ability) => t(`attributes.${ability}`)).join(', ');
}

/** „Charisma · Vollzauberer“ */
export function spellcastingText(spellcasting: ClassSpellcasting, t: Translate): string {
  return `${t(`attributes.${spellcasting.ability}`)} · ${t(`characterClasses.progressions.${spellcasting.progression}`)}`;
}

/** „Mittelgroß oder Klein“ */
export function sizesText(sizes: readonly CreatureSize[], t: Translate): string {
  return sizes.map((size) => t(`sizes.${size}`)).join(` ${t('characterOptions.or')} `);
}

/** „Wähle 2 aus: Athletik, Einschüchtern …“ – bei freier Wahl „3 beliebige“ */
export function skillChoiceText(choice: SkillChoice, t: Translate): string {
  if (choice.options.length === SKILLS.length) {
    return t('characterOptions.anySkills', { count: choice.count });
  }
  return t('characterOptions.skillChoice', { count: choice.count, options: skillsText(choice.options, t) });
}

/** Fertigkeiten alphabetisch nach ihrem deutschen Namen */
export function skillsText(skills: readonly Skill[], t: Translate): string {
  return skills
    .map((skill) => t(`skills.${skill}`))
    .sort((a, b) => a.localeCompare(b, 'de'))
    .join(', ');
}

/** „Geschicklichkeit +2“, „Charisma +2, 2 weitere deiner Wahl +1“, „Alle Attribute +1“ */
export function abilityIncreaseText(increase: AbilityScoreIncrease, t: Translate): string {
  const fixed = ABILITIES.flatMap((ability) => {
    const amount = increase.fixed[ability];
    return amount === undefined ? [] : [{ ability, amount }];
  });
  const everyAbility = fixed.length === ABILITIES.length && fixed.every(({ amount }) => amount === fixed[0]?.amount);
  const parts = everyAbility
    ? [t('characterOptions.allAbilities', { amount: fixed[0]?.amount ?? 0 })]
    : fixed.map(({ ability, amount }) => `${t(`attributes.${ability}`)} +${amount}`);
  const choice = increase.choice === null ? [] : [t('characterOptions.abilityChoice', { ...increase.choice })];
  return [...parts, ...choice].join(', ');
}
