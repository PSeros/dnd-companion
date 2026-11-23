import { ABILITIES, type Ability, type AbilityScores, type Edition, type FeatGrant, type Feature } from '@dnd/domain';

/** Ein Talent, wie es die Seite zur Wahl stellt */
export type FeatOption = Pick<
  Feature,
  'id' | 'slug' | 'name' | 'edition' | 'featCategory' | 'prerequisite' | 'abilityIncrease' | 'description'
>;

/** SRD 5.2.1 führt die Attributswerterhöhung als Talent; die Seite bietet sie ohnehin immer zuerst an. */
const ABILITY_SCORE_IMPROVEMENT_SLUG = 'attributswerterhoehung';

/** 2014 jedes Talent; 2024 allgemeine (und unsortierte aus Paketen), auf der Stufe der epischen Gabe auch diese */
export function featChoices(
  feats: readonly FeatOption[],
  context: { readonly edition: Edition; readonly grant: FeatGrant },
): FeatOption[] {
  const allowed = (feat: FeatOption) =>
    context.edition === '2014' ||
    feat.featCategory === null ||
    feat.featCategory === 'general' ||
    (context.grant === 'epicBoon' && feat.featCategory === 'epicBoon');
  return feats
    .filter((feat) => feat.slug !== ABILITY_SCORE_IMPROVEMENT_SLUG && allowed(feat))
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));
}

export type UnmetPrerequisite =
  | { readonly kind: 'level'; readonly level: number }
  | { readonly kind: 'abilities'; readonly abilities: readonly Ability[]; readonly minimum: number };

interface PrerequisiteContext {
  readonly scores: AbilityScores;
  /** Charakterstufe nach dem Aufstieg */
  readonly level: number;
  /** Attributsnamen, wie sie in den Voraussetzungen stehen („Stärke“) */
  readonly abilityNames: Readonly<Record<Ability, string>>;
}

/**
 * Was an einer Voraussetzung wie „min. 4. Stufe, min. Stärke oder Geschicklichkeit 13“ fehlt; null = erfüllt.
 * Was sich nicht lesen lässt (etwa „Merkmal Zauberwirken“), gilt als erfüllt.
 */
export function unmetPrerequisite(prerequisite: string | null, context: PrerequisiteContext): UnmetPrerequisite | null {
  if (prerequisite === null) {
    return null;
  }
  return (
    prerequisite
      .split(',')
      .flatMap((part) => unmetPart(part, context))
      .at(0) ?? null
  );
}

function unmetPart(part: string, context: PrerequisiteContext): UnmetPrerequisite[] {
  const number = /\d+/.exec(part);
  if (number === null) {
    return [];
  }
  const value = Number(number[0]);
  if (/Stufe/.test(part)) {
    return context.level >= value ? [] : [{ kind: 'level', level: value }];
  }
  const abilities = ABILITIES.filter((ability) => part.includes(context.abilityNames[ability]));
  const reaches = (ability: Ability) => context.scores[ability] >= value;
  const met = / oder /.test(part) ? abilities.some(reaches) : abilities.every(reaches);
  return met ? [] : [{ kind: 'abilities', abilities, minimum: value }];
}
