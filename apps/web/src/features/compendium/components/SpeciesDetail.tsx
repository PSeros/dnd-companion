import type { SpeciesView, SpeciesWithTraits } from '@dnd/application';
import type { Species } from '@dnd/domain';
import { PersonStanding } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { catalogHref, compendiumHref } from '../compendiumLinks';
import { abilityIncreaseText, sizesText, speedText } from '../presenters/characterOptionLabels';
import { EntryHeader } from './EntryHeader';
import { type Fact, FactList } from './FactList';
import { SourceNote } from './SourceNote';
import { TraitList } from './TraitList';

export function SpeciesDetail({ view }: { readonly view: SpeciesView }) {
  const t = useTranslations();
  const { entry, parent } = view;
  return (
    <article className="space-y-8">
      <EntryHeader
        backHref={catalogHref('species', entry.edition)}
        icon={PersonStanding}
        subtitle={
          parent === null ? (
            t('species.kind', { edition: entry.edition })
          ) : (
            <Link href={speciesHref(parent) as Route} className="hover:text-foreground">
              {t('species.subspeciesOf', { parent: parent.name })}
            </Link>
          )
        }
        name={entry.name}
        edition={entry.edition}
        source={entry.source}
        editions={view.editions}
        hrefFor={(edition) => compendiumHref({ kind: 'species', slug: entry.slug, edition })}
      />
      <FactList facts={speciesFacts(entry, t)} />
      {entry.description !== '' && <Markdown>{entry.description}</Markdown>}
      {view.traits.length > 0 && (
        <section aria-labelledby="traits" className="space-y-3">
          <h2 id="traits" className="text-xl font-semibold">
            {t('species.traits')}
          </h2>
          <TraitList traits={view.traits} />
        </section>
      )}
      {view.subspecies.length > 0 && (
        <section aria-labelledby="subspecies" className="space-y-6">
          <h2 id="subspecies" className="text-xl font-semibold">
            {t('species.subspecies')}
          </h2>
          {view.subspecies.map((child) => (
            <Subspecies key={child.entry.id} subspecies={child} />
          ))}
        </section>
      )}
      <SourceNote source={entry.source} pack={view.pack} />
    </article>
  );
}

function Subspecies({ subspecies: { entry, traits } }: { readonly subspecies: SpeciesWithTraits }) {
  const t = useTranslations();
  return (
    <section aria-label={entry.name} className="space-y-3">
      <h3 className="text-lg font-semibold">
        <Link href={speciesHref(entry) as Route} className="text-heading hover:text-buff-foreground">
          {entry.name}
        </Link>
      </h3>
      {entry.abilityScoreIncrease !== null && (
        <p className="text-sm">
          <span className="text-muted-foreground">{t('species.abilityScoreIncrease')}: </span>
          {abilityIncreaseText(entry.abilityScoreIncrease, t)}
        </p>
      )}
      <TraitList traits={traits} />
    </section>
  );
}

/** Unterarten ohne eigene Größe oder Bewegungsrate behalten die ihres Volkes. */
function speciesFacts(entry: Species, t: ReturnType<typeof useTranslations>): (Fact | null)[] {
  const inherited = entry.parent === null ? '' : t('species.sameAsParent', { parent: entry.parent });
  return [
    { label: t('species.size'), value: entry.sizes.length === 0 ? inherited : sizesText(entry.sizes, t) },
    { label: t('species.speed'), value: entry.speed === null ? inherited : speedText(entry.speed) },
    entry.abilityScoreIncrease === null
      ? null
      : { label: t('species.abilityScoreIncrease'), value: abilityIncreaseText(entry.abilityScoreIncrease, t) },
  ];
}

function speciesHref(species: Species): string {
  return compendiumHref({ kind: 'species', slug: species.slug, edition: species.edition });
}
