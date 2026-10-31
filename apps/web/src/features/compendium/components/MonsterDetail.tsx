import type { CompendiumEntryView } from '@dnd/application';
import type { Monster, MonsterTrait } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { signed } from '../../characters/wizard/wizardLabels';
import { compendiumHref } from '../compendiumLinks';
import { damageText, traitHeading } from '../presenters/monsterLabels';
import { EditionSwitch } from './EditionSwitch';
import { MonsterCard } from './MonsterCard';
import { SourceNote } from './SourceNote';

type TraitSection = 'traits' | 'actions' | 'bonusActions' | 'reactions' | 'legendaryActions';

const SECTIONS: readonly TraitSection[] = ['traits', 'actions', 'bonusActions', 'reactions', 'legendaryActions'];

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
          {SECTIONS.map((section) => (
            <TraitList key={section} section={section} monster={monster} />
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

function TraitList({ section, monster }: { readonly section: TraitSection; readonly monster: Monster }) {
  const t = useTranslations('monsters');
  const traits = monster[section];
  const intro = section === 'legendaryActions' ? monster.legendaryActionsIntro : null;
  if (traits.length === 0) {
    return null;
  }
  return (
    <section className="rounded-2xl border bg-card p-5">
      <h2 className="mb-3 font-display text-lg font-semibold text-primary">{t(`sections.${section}`)}</h2>
      {intro !== null && <p className="mb-3 text-sm text-muted-foreground">{intro}</p>}
      <div className="space-y-4">
        {traits.map((trait, index) => (
          <TraitEntry key={`${index}-${trait.name}`} trait={trait} />
        ))}
      </div>
    </section>
  );
}

function TraitEntry({ trait }: { readonly trait: MonsterTrait }) {
  const t = useTranslations();
  const { name, note } = traitHeading(trait.name);
  const { attack } = trait;
  return (
    <div>
      <h3 className="flex flex-wrap items-center gap-2 font-sans text-base font-semibold text-heading">
        {name}
        {note !== null && (
          <span className="rounded-full border px-2 py-px text-xs font-normal text-muted-foreground">{note}</span>
        )}
        {attack !== null && (
          <>
            <span
              title={t('monsters.attackBonus')}
              className="rounded-md border border-buff-border bg-secondary px-2 py-px text-xs font-semibold text-secondary-foreground"
            >
              {signed(attack.attackBonus)}
            </span>
            <span title={t('monsters.reach')} className="rounded-md border px-2 py-px text-xs font-normal">
              {attack.reach}
            </span>
            {attack.damage.map((damage, index) => (
              <span
                key={`${index}-${damage.type}`}
                title={t('monsters.damage')}
                className="rounded-md border border-condition-border bg-condition px-2 py-px text-xs font-normal text-condition-foreground"
              >
                {damageText(damage, t)}
              </span>
            ))}
          </>
        )}
      </h3>
      <Markdown className="mt-1">{trait.description}</Markdown>
    </div>
  );
}
