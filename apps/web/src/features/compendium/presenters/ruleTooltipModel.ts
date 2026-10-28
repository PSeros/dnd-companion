import type { ConditionRule, Feature, Spell } from '@dnd/domain';
import { compendiumHref } from '../compendiumLinks';

export type RuleFactKey = 'castingTime' | 'range' | 'components' | 'duration' | 'prerequisite';
export type RuleTag = 'ritual' | 'concentration';

/** Alles, was ein Hover-Tooltip zu einer Regelreferenz anzeigt – bereits formatiert. */
export interface RuleTooltipModel {
  readonly title: string;
  readonly subtitle: string | null;
  readonly facts: readonly { readonly key: RuleFactKey; readonly value: string }[];
  readonly tags: readonly RuleTag[];
  readonly excerpt: string;
  readonly href: string;
}

export interface SpellLabels {
  readonly school: (school: string) => string;
  readonly level: (level: number) => string;
}

const EXCERPT_LENGTH = 320;

export function spellTooltipModel(spell: Spell, labels: SpellLabels): RuleTooltipModel {
  return {
    title: spell.name,
    subtitle: `${labels.school(spell.school)} · ${labels.level(spell.level)}`,
    facts: [
      { key: 'castingTime', value: spell.castingTime },
      { key: 'range', value: spell.range },
      { key: 'components', value: componentCodes(spell) },
      { key: 'duration', value: spell.duration },
    ],
    tags: [
      ...(spell.ritual ? (['ritual'] as const) : []),
      ...(spell.concentration ? (['concentration'] as const) : []),
    ],
    excerpt: plainExcerpt(spell.description, EXCERPT_LENGTH),
    href: compendiumHref({ kind: 'spell', slug: spell.slug, edition: spell.edition }),
  };
}

/** `subtitle` kommt fertig formatiert, z. B. „Klassenmerkmal · Barbar · Stufe 1“. */
export function featureTooltipModel(feature: Feature, subtitle: string): RuleTooltipModel {
  return {
    title: feature.name,
    subtitle,
    facts: feature.prerequisite === null ? [] : [{ key: 'prerequisite', value: feature.prerequisite }],
    tags: [],
    excerpt: plainExcerpt(feature.description, EXCERPT_LENGTH),
    href: compendiumHref({ kind: 'feature', slug: feature.slug, edition: feature.edition }),
  };
}

export function conditionTooltipModel(condition: ConditionRule): RuleTooltipModel {
  return {
    title: condition.name,
    subtitle: null,
    facts: [],
    tags: [],
    excerpt: plainExcerpt(condition.description, EXCERPT_LENGTH),
    href: compendiumHref({ kind: 'condition', slug: condition.slug, edition: condition.edition }),
  };
}

export function componentCodes(spell: Pick<Spell, 'components'>): string {
  const { verbal, somatic, material } = spell.components;
  return [verbal && 'V', somatic && 'G', material !== null && 'M'].filter(Boolean).join(', ');
}

/** Markdown → schlichter Text für kurze Vorschauen, an einer Wortgrenze gekürzt. */
export function plainExcerpt(markdown: string, maxLength: number): string {
  const plain = markdown
    .replace(/^\|?\s*-{3}.*$/gm, '')
    .replace(/[*_#>`]/g, '')
    .replace(/\|/g, ' ')
    .replace(/^\s*-\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLength) {
    return plain;
  }
  const cut = plain.slice(0, maxLength + 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}
