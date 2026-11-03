import type { Ability } from '../abilities/abilityScore';
import type { Edition } from '../campaign/edition';
import type { Skill } from '../proficiency/skill';
import type { ContentSource } from './contentSource';
import type { Feature } from './feature';

export interface Background {
  /** Global eindeutig: `${edition}:${slug}` */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  readonly skillProficiencies: readonly Skill[];
  /** Texte wie im Regelwerk („Wähle eine Art von Spielset aus“); null = keine */
  readonly toolProficiencies: string | null;
  readonly languages: string | null;
  /** Markdown */
  readonly equipment: string;
  /** 2024: drei Attribute – eines +2 und ein anderes +1 oder alle drei +1; 2014 leer */
  readonly abilityScores: readonly Ability[];
  /** 2024: Herkunftstalent wie im Text, z. B. „Eingeweihter der Magie (Kleriker)“; 2014 null */
  readonly feat: string | null;
  /** Markdown: Beschreibung und Vorschläge fürs Rollenspiel */
  readonly description: string;
}

/** 2014: das Hintergrundmerkmal („Zufluchtsort der Gläubigen“) */
export function backgroundFeaturesOf(
  features: readonly Feature[],
  background: Pick<Background, 'name' | 'edition'>,
): Feature[] {
  return features.filter(
    (feature) =>
      feature.kind === 'backgroundFeature' &&
      feature.origin === background.name &&
      feature.edition === background.edition,
  );
}

/** 2024: das Herkunftstalent; ein Zusatz wie „(Kleriker)“ gehört nicht zum Namen. */
export function originFeatOf(
  features: readonly Feature[],
  background: Pick<Background, 'feat' | 'edition'>,
): Feature | null {
  const name = background.feat?.replace(/\s*\(.*\)$/, '');
  return (
    features.find(
      (feature) => feature.kind === 'feat' && feature.name === name && feature.edition === background.edition,
    ) ?? null
  );
}
