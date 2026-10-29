import type { Background, ClassDescription, Species } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import {
  abilitiesText,
  abilityIncreaseText,
  sizesText,
  skillsText,
  speedText,
} from '../presenters/characterOptionLabels';
import { type EntryCard, EntryCardGrid } from './EntryCardGrid';
import { ProgressionBadge } from './ProgressionBadge';

/**
 * Für die Wahl einer Klasse zählen Hauptattribut und Art der Magie. Das Attribut zum Zauberwirken ist stets ein
 * Hauptattribut und steht deshalb nur auf der Detailseite, ebenso Trefferwürfel und Übungen.
 */
export function ClassCatalog({ classes }: { readonly classes: readonly ClassDescription[] }) {
  const t = useTranslations();
  const cards = classes.map((entry): EntryCard => ({
    ...cardOf(entry, compendiumHref({ kind: 'class', slug: entry.slug, edition: entry.edition })),
    details: (
      <>
        {entry.primaryAbilities.length > 0 && (
          <span className="block">
            {t('characterClasses.primaryAbilities')}:{' '}
            <span className="text-foreground/90">{abilitiesText(entry.primaryAbilities, t)}</span>
          </span>
        )}
        {entry.spellcasting !== null && <ProgressionBadge progression={entry.spellcasting.progression} />}
      </>
    ),
  }));
  return <EntryCardGrid cards={cards} label={t('characterClasses.title')} />;
}

/** Unterarten stehen bei ihrem Volk; ohne auffindbares Volk (etwa ein Tippfehler im Paket) stehen sie allein. */
export function SpeciesCatalog({ species }: { readonly species: readonly Species[] }) {
  const t = useTranslations();
  const names = new Set(species.map((entry) => entry.name));
  const cards = species
    .filter((entry) => entry.parent === null || !names.has(entry.parent))
    .map((entry): EntryCard => {
      const children = species.filter((child) => child.parent === entry.name).map((child) => child.name);
      const increase = entry.abilityScoreIncrease === null ? [] : [abilityIncreaseText(entry.abilityScoreIncrease, t)];
      const size = entry.sizes.length === 0 ? [] : [sizesText(entry.sizes, t)];
      const speed = entry.speed === null ? [] : [speedText(entry.speed)];
      return {
        ...cardOf(entry, compendiumHref({ kind: 'species', slug: entry.slug, edition: entry.edition })),
        details: (
          <>
            {[...size, ...speed, ...increase].join(' · ')}
            {children.length > 0 && (
              <span className="mt-1 block">
                {t('species.subspecies')}: {children.join(', ')}
              </span>
            )}
          </>
        ),
      };
    });
  return <EntryCardGrid cards={cards} label={t('species.title')} />;
}

export function BackgroundCatalog({ backgrounds }: { readonly backgrounds: readonly Background[] }) {
  const t = useTranslations();
  const cards = backgrounds.map((entry): EntryCard => {
    const feat = entry.feat === null ? [] : [entry.feat];
    return {
      ...cardOf(entry, compendiumHref({ kind: 'background', slug: entry.slug, edition: entry.edition })),
      details: [skillsText(entry.skillProficiencies, t), ...feat].join(' · '),
    };
  });
  return <EntryCardGrid cards={cards} label={t('backgrounds.title')} />;
}

function cardOf(entry: ClassDescription | Species | Background, href: string): Omit<EntryCard, 'details'> {
  return { id: entry.id, href, name: entry.name, edition: entry.edition, source: entry.source };
}
