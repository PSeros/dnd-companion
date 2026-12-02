import type { CompendiumEntryView } from '@dnd/application';
import type { Feature } from '@dnd/domain';
import { ArrowLeft, KeyRound, Wand } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { compendiumHref } from '../compendiumLinks';
import { featureSubtitle } from '../presenters/featureLabels';
import { EditionSwitch } from './EditionSwitch';
import { EntryBadges } from './EntryBadges';
import { SourceNote } from './SourceNote';

export function FeatureDetail(props: {
  readonly view: CompendiumEntryView<Feature>;
  readonly backHref: string;
  readonly campaignId?: string;
}) {
  const t = useTranslations();
  const { entry: feature, editions } = props.view;
  return (
    <article className="space-y-6">
      <Link
        href={props.backHref as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('compendium.back')}
      </Link>
      <header>
        <p className="flex items-center gap-2 text-sm text-buff-foreground">
          <Wand aria-hidden className="size-4" />
          {featureSubtitle(feature, t)}
          {feature.level !== null && <> · {t('abilities.level', { level: feature.level })}</>}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold sm:text-4xl">{feature.name}</h1>
          <EntryBadges edition={feature.edition} source={feature.source} showEdition={false} />
        </div>
        <div className="mt-3">
          <EditionSwitch
            current={feature.edition}
            editions={editions}
            hrefFor={(edition) =>
              compendiumHref({ kind: 'feature', slug: feature.slug, edition, campaignId: props.campaignId })
            }
          />
        </div>
      </header>
      {feature.prerequisite !== null && (
        <p className="flex items-start gap-2 rounded-xl border bg-card p-4 text-sm">
          <KeyRound aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            <span className="text-muted-foreground">{t('abilities.prerequisite')}: </span>
            {feature.prerequisite}
          </span>
        </p>
      )}
      <Markdown>{feature.description}</Markdown>
      <SourceNote source={feature.source} pack={props.view.pack} />
    </article>
  );
}
