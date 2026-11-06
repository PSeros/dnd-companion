import {
  type ConditionRule,
  type Edition,
  type Feature,
  matchesSearch,
  normalizeSearchText,
  type Species,
  type Spell,
} from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, inEdition, visibleCompendium } from './visibleCompendium';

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

  /** Alle Einträge, die der Betrachter sehen darf. */
  async allHits(scope: CompendiumScope): Promise<CompendiumHit[]> {
    const { catalog } = this.deps;
    const [visible, conditions, classes, species, backgrounds, items, monsters] = await Promise.all([
      visibleCompendium(this.deps, scope),
      catalog.conditions(),
      catalog.classes(),
      catalog.species(),
      catalog.backgrounds(),
      catalog.items(),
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
      ...inEdition(items, edition).map((entry) => plainHit('item', entry)),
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

function byPrefixThenName(query: string): (a: CompendiumHit, b: CompendiumHit) => number {
  const prefix = normalizeSearchText(query);
  const rank = (hit: CompendiumHit) => (normalizeSearchText(hit.name).startsWith(prefix) ? 0 : 1);
  return (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'de') || a.edition.localeCompare(b.edition);
}
