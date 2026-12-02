import type { CompendiumEntryView } from '@dnd/application';
import type { Monster } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { compendiumHref } from '../compendiumLinks';
import { EditionSwitch } from './EditionSwitch';
import { MonsterCard } from './MonsterCard';
import { MONSTER_SECTIONS, MonsterTraitList } from './MonsterTraitList';
import { SourceNote } from './SourceNote';

/** Wertekasten nach Entwurf B: links die Kampfkarte, rechts Merkmale und Aktionen */
export function MonsterDetail({ view }: { readonly view: CompendiumEntryView<Monster> }) {
  const t = useTranslations();
  const { entry: monster, editions } = view;
  return (
    <article className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/compendium/monsters?regeln=${monster.edition}` as Route}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden className="size-4" />
          {t('compendium.back')}
        </Link>
        <EditionSwitch
          current={monster.edition}
          editions={editions}
          hrefFor={(edition) => compendiumHref({ kind: 'monster', slug: monster.slug, edition })}
        />
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <MonsterCard
          monster={monster}
          heading={<h1 className="font-display text-3xl font-semibold text-heading">{monster.name}</h1>}
        />
        <div className="min-w-0 space-y-4">
          {MONSTER_SECTIONS.map((section) => (
            <MonsterTraitList key={section} section={section} monster={monster} />
          ))}
          {monster.description !== '' && (
            <section className="rounded-2xl border bg-card p-5">
              <h2 className="mb-2 font-display text-lg font-semibold text-primary">{t('monsters.description')}</h2>
              <Markdown>{monster.description}</Markdown>
            </section>
          )}
          <SourceNote source={monster.source} pack={view.pack} />
        </div>
      </div>
    </article>
  );
}
