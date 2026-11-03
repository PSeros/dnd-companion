import type { Ability } from '../abilities/abilityScore';
import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import type { CreatureSize } from './creatureSize';
import type { Feature } from './feature';

/** Attributswerterhöhung eines Volkes nach den Regeln von 2014 */
export interface AbilityScoreIncrease {
  /** z. B. Zwerg: Konstitution +2 */
  readonly fixed: Readonly<Partial<Record<Ability, number>>>;
  /** Frei wählbar unter den übrigen Attributen (Halbelf: zwei andere je +1); null = keine Wahl */
  readonly choice: { readonly count: number; readonly amount: number } | null;
}

/** Volk (2014) bzw. Spezies (2024); ihre Merkmale sind eigene Fähigkeiten (`Feature`). */
export interface Species {
  /** Global eindeutig: `${edition}:${slug}` */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  /** Das Volk einer Unterart (2014: Hochelf → Elf); null bei Völkern und Spezies */
  readonly parent: string | null;
  /** Wählbare Größen; leer bei einer Unterart, die die Größe ihres Volkes behält */
  readonly sizes: readonly CreatureSize[];
  /** Bewegungsrate in Metern; null bei einer Unterart, die die ihres Volkes behält */
  readonly speed: number | null;
  /** Nur 2014 – nach den Regeln von 2024 erhöht der Hintergrund die Attributswerte. */
  readonly abilityScoreIncrease: AbilityScoreIncrease | null;
  /** Markdown: Beschreibung und Angaben ohne Regelwirkung wie Alter, Gesinnung und Sprachen */
  readonly description: string;
}

/** Merkmale genau dieses Volkes bzw. dieser Unterart (ohne die des übergeordneten Volkes) */
export function speciesTraitsOf(features: readonly Feature[], species: Pick<Species, 'name' | 'edition'>): Feature[] {
  return features.filter(
    (feature) =>
      feature.kind === 'speciesTrait' && feature.origin === species.name && feature.edition === species.edition,
  );
}

export function subspeciesOf(all: readonly Species[], species: Pick<Species, 'name' | 'edition'>): Species[] {
  return all.filter((candidate) => candidate.parent === species.name && candidate.edition === species.edition);
}
