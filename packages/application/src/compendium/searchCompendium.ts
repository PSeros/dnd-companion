import {
  type ConditionRule,
  type ContentSource,
  type Edition,
  type Feature,
  matchesSearch,
  normalizeSearchText,
  type Spell,
} from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, visibleCompendium } from './visibleCompendium';

export type CompendiumHitKind = 'spell' | 'feature' | 'condition';

export interface CompendiumHit {
  readonly kind: CompendiumHitKind;
  readonly slug: string;
  readonly name: string;
  readonly edition: Edition;
  readonly homebrew: boolean;
  /** Grad bei Zaubern, Stufe bei Merkmalen */
  readonly level: number | null;
  /** Herkunft bei Merkmalen (Klasse, Volk …) */
  readonly origin: string | null;
}

const DEFAULT_LIMIT = 12;

/** Schnellsuche über alle Kompendium-Einträge (Strg+K); Namensanfänge zuerst. */
export class SearchCompendium {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly query: string;
    readonly limit?: number;
  }): Promise<readonly CompendiumHit[]> {
    if (normalizeSearchText(input.query) === '') {
      return [];
    }
    const hits = await this.allHits(input.scope);
    return hits
      .filter((hit) => matchesSearch(hit.name, input.query))
      .sort(byPrefixThenName(input.query))
      .slice(0, input.limit ?? DEFAULT_LIMIT);
  }

  private async allHits(scope: CompendiumScope): Promise<CompendiumHit[]> {
    const [visible, conditions] = await Promise.all([
      visibleCompendium(this.deps, scope),
      this.deps.catalog.conditions(),
    ]);
    return [
      ...visible.spells.map(spellHit),
      ...visible.features.map(featureHit),
      ...conditions.filter((rule) => visible.edition === null || rule.edition === visible.edition).map(conditionHit),
    ];
  }
}

function spellHit(spell: Spell): CompendiumHit {
  return { ...identity('spell', spell), level: spell.level, origin: null };
}

function featureHit(feature: Feature): CompendiumHit {
  return {
    ...identity('feature', feature),
    level: feature.level,
    origin: feature.origin === '' ? null : feature.origin,
  };
}

function conditionHit(rule: ConditionRule): CompendiumHit {
  return { ...identity('condition', rule), level: null, origin: null };
}

function identity(
  kind: CompendiumHitKind,
  entry: { readonly slug: string; readonly name: string; readonly edition: Edition; readonly source: ContentSource },
) {
  return { kind, slug: entry.slug, name: entry.name, edition: entry.edition, homebrew: entry.source === 'homebrew' };
}

function byPrefixThenName(query: string): (a: CompendiumHit, b: CompendiumHit) => number {
  const prefix = normalizeSearchText(query);
  const rank = (hit: CompendiumHit) => (normalizeSearchText(hit.name).startsWith(prefix) ? 0 : 1);
  return (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'de') || a.edition.localeCompare(b.edition);
}
