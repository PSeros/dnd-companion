import type { BackgroundView } from '@dnd/application';
import { Compass } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { catalogHref, compendiumHref } from '../compendiumLinks';
import { abilitiesText, skillsText } from '../presenters/characterOptionLabels';
import { EntryHeader } from './EntryHeader';
import { type Fact, FactList } from './FactList';
import { RuleTooltip } from './RuleTooltip';
import { SourceNote } from './SourceNote';
import { TraitList } from './TraitList';

export function BackgroundDetail({ view }: { readonly view: BackgroundView }) {
  const t = useTranslations();
  const { entry } = view;
  return (
    <article className="space-y-8">
      <EntryHeader
        backHref={catalogHref('background', entry.edition)}
        icon={Compass}
        subtitle={t('backgrounds.kind')}
        name={entry.name}
        edition={entry.edition}
        source={entry.source}
        editions={view.editions}
        hrefFor={(edition) => compendiumHref({ kind: 'background', slug: entry.slug, edition })}
      />
      <FactList facts={backgroundFacts(view, t)} />
      {entry.description !== '' && <Markdown>{entry.description}</Markdown>}
      {view.features.length > 0 && (
        <section aria-labelledby="background-features" className="space-y-3">
          <h2 id="background-features" className="text-xl font-semibold">
            {t('backgrounds.features')}
          </h2>
          <TraitList traits={view.features} />
        </section>
      )}
      <SourceNote source={entry.source} pack={view.pack} />
    </article>
  );
}

function backgroundFacts({ entry, feat }: BackgroundView, t: ReturnType<typeof useTranslations>): (Fact | null)[] {
  return [
    entry.abilityScores.length === 0
      ? null
      : {
          label: t('backgrounds.abilityScores'),
          value: (
            <>
              {abilitiesText(entry.abilityScores, t)}
              <span className="block text-sm text-muted-foreground">{t('backgrounds.abilityScoresHint')}</span>
            </>
          ),
        },
    entry.feat === null
      ? null
      : {
          label: t('backgrounds.feat'),
          value:
            feat === null ? (
              entry.feat
            ) : (
              <RuleTooltip
                kind="feature"
                slug={feat.slug}
                edition={feat.edition}
                href={compendiumHref({ kind: 'feature', slug: feat.slug, edition: feat.edition })}
                className="underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground hover:decoration-primary"
              >
                {entry.feat}
              </RuleTooltip>
            ),
        },
    { label: t('backgrounds.skills'), value: skillsText(entry.skillProficiencies, t) },
    entry.toolProficiencies === null ? null : { label: t('backgrounds.tools'), value: entry.toolProficiencies },
    entry.languages === null ? null : { label: t('backgrounds.languages'), value: entry.languages },
    { label: t('backgrounds.equipment'), value: entry.equipment },
  ];
}
