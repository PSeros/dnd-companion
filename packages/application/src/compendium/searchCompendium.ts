import {
  type ConditionRule,
  type Edition,
  type Feature,
  matchesSearch,
  normalizeSearchText,
  searchRank,
  type Species,
  type Spell,
} from '@dnd/domain';
import {
  type CompendiumDeps,
  type CompendiumScope,
  inEdition,
  visibleCompendium,
  visibleItems,
} from './visibleCompendium';

export type CompendiumHitKind =
  'spell' | 'feature' | 'condition' | 'class' | 'species' | 'background' | 'item' | 'monster';

export interface CompendiumHit {
  readonly kind: CompendiumHitKind;
  readonly slug: string;
  readonly name: string;
  readonly edition: Edition;
  readonly homebrew: boolean;
  /** Grad bei Zaubern, Stufe bei Merkmalen */
  readonly level: number | null;
  /** Herkunft bei Merkmalen (Klasse, Volk …), Volk bei Unterarten */
  readonly origin: string | null;
}

const DEFAULT_LIMIT = 12;

export interface CompendiumHitsByKind {
  readonly hits: readonly CompendiumHit[];
  /** Wie viele Treffer jede Art insgesamt hat, auch über die gelieferten hinaus */
  readonly totals: Readonly<Partial<Record<CompendiumHitKind, number>>>;
}

/** Schnellsuche über alle Kompendium-Einträge (Strg+K); die besten Treffer zuerst (`searchRank`). */
export class SearchCompendium {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly query: string;
    readonly limit?: number;
  }): Promise<readonly CompendiumHit[]> {
    const hits = await this.ranked(input.scope, input.query);
    return hits.slice(0, input.limit ?? DEFAULT_LIMIT);
  }

  /** Je Art nur die ersten `limitOf(kind)` Treffer, dazu die Zahl aller, damit die Suche „Weitere“ anbieten kann */
  async byKind(input: {
    readonly scope: CompendiumScope;
    readonly query: string;
    readonly limitOf: (kind: CompendiumHitKind) => number;
  }): Promise<CompendiumHitsByKind> {
    const hits = await this.ranked(input.scope, input.query);
    const totals: Partial<Record<CompendiumHitKind, number>> = {};
    const kept = hits.filter((hit) => {
      const seen = totals[hit.kind] ?? 0;
      totals[hit.kind] = seen + 1;
      return seen < input.limitOf(hit.kind);
    });
    return { hits: kept, totals };
  }

  private async ranked(scope: CompendiumScope, query: string): Promise<CompendiumHit[]> {
    if (normalizeSearchText(query) === '') {
      return [];
    }
    const hits = await this.allHits(scope);
    return hits.filter((hit) => matchesSearch(hit.name, query)).sort(byRankThenName(query));
  }

  /** Alle Einträge, die der Betrachter sehen darf, samt seinem eigenen und geteiltem Homebrew. */
  async allHits(scope: CompendiumScope): Promise<CompendiumHit[]> {
    const { catalog } = this.deps;
    const [visible, conditions, classes, species, backgrounds, items, monsters] = await Promise.all([
      visibleCompendium(this.deps, scope),
      catalog.conditions(),
      catalog.classes(),
      catalog.species(),
      catalog.backgrounds(),
      visibleItems(this.deps, scope),
      catalog.monsters(),
    ]);
    const { edition } = visible;
    return [
      ...visible.spells.map(spellHit),
      ...visible.features.map(featureHit),
      ...inEdition(conditions, edition).map((rule) => plainHit('condition', rule)),
      ...inEdition(classes, edition).map((entry) => plainHit('class', entry)),
      ...inEdition(species, edition).map(speciesHit),
      ...inEdition(backgrounds, edition).map((entry) => plainHit('background', entry)),
      ...items.map((entry) => plainHit('item', entry)),
      ...inEdition(monsters, edition).map((entry) => plainHit('monster', entry)),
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

function speciesHit(species: Species): CompendiumHit {
  return { ...identity('species', species), level: null, origin: species.parent };
}

function plainHit(kind: CompendiumHitKind, entry: Identified): CompendiumHit {
  return { ...identity(kind, entry), level: null, origin: null };
}

type Identified = Pick<ConditionRule, 'slug' | 'name' | 'edition' | 'source'>;

function identity(kind: CompendiumHitKind, entry: Identified) {
  return { kind, slug: entry.slug, name: entry.name, edition: entry.edition, homebrew: entry.source === 'homebrew' };
}

function byRankThenName(query: string): (a: CompendiumHit, b: CompendiumHit) => number {
  const rank = (hit: CompendiumHit) => searchRank(hit.name, query);
  return (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'de') || a.edition.localeCompare(b.edition);
}
