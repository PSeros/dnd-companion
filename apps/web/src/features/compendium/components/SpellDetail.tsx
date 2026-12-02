import type { CompendiumEntryView } from '@dnd/application';
import type { Spell } from '@dnd/domain';
import { ArrowLeft, Clock, Crosshair, Hand, Hourglass, type LucideIcon, Sparkles, Users } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { SourceNote } from './SourceNote';
import { compendiumHref } from '../compendiumLinks';
import { componentCodes } from '../presenters/ruleTooltipModel';
import { EditionSwitch } from './EditionSwitch';
import { EntryBadges } from './EntryBadges';
import { SpellFlags } from './SpellFlags';

export function SpellDetail(props: {
  readonly view: CompendiumEntryView<Spell>;
  readonly backHref: string;
  readonly campaignId?: string;
}) {
  const t = useTranslations();
  const { entry: spell, editions } = props.view;
  const backHref = props.backHref;
  return (
    <article className="space-y-6">
      <Link
        href={backHref as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('compendium.back')}
      </Link>
      <header>
        <p className="flex items-center gap-2 text-sm text-buff-foreground">
          <Sparkles aria-hidden className="size-4" />
          {t(`spells.schools.${spell.school}`)} · {t('spells.level', { level: spell.level })}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold sm:text-4xl">{spell.name}</h1>
          <SpellFlags ritual={spell.ritual} concentration={spell.concentration} />
          <EntryBadges edition={spell.edition} source={spell.source} showEdition={false} />
        </div>
        <div className="mt-3">
          <EditionSwitch
            current={spell.edition}
            editions={editions}
            hrefFor={(edition) =>
              compendiumHref({ kind: 'spell', slug: spell.slug, edition, campaignId: props.campaignId })
            }
          />
        </div>
      </header>
      <dl className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2 sm:p-5">
        <Fact icon={Clock} label={t('spells.fields.castingTime')} value={spell.castingTime} />
        <Fact icon={Crosshair} label={t('spells.fields.range')} value={spell.range} />
        <Fact
          icon={Hand}
          label={t('spells.fields.components')}
          value={componentCodes(spell)}
          note={
            spell.components.material === null
              ? undefined
              : t('spells.material', { material: spell.components.material })
          }
        />
        <Fact icon={Hourglass} label={t('spells.fields.duration')} value={spell.duration} />
        <Fact
          icon={Users}
          label={t('spells.fields.classes')}
          value={spell.classes.map((spellClass) => t(`spells.classes.${spellClass}`)).join(', ')}
        />
      </dl>
      <Markdown>{spell.description}</Markdown>
      {spell.higherLevels !== null && (
        <section className="rounded-xl border border-buff-border bg-secondary/40 p-4 sm:p-5">
          <h2 className="text-base font-semibold">{t('spells.higherLevels')}</h2>
          <Markdown className="mt-2">{spell.higherLevels}</Markdown>
        </section>
      )}
      <SourceNote source={spell.source} pack={props.view.pack} />
    </article>
  );
}

function Fact(props: {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly value: string;
  readonly note?: string;
}) {
  const Icon = props.icon;
  return (
    <div className="flex gap-3">
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <dt className="text-xs tracking-wider text-muted-foreground uppercase">{props.label}</dt>
        <dd className="text-heading">{props.value}</dd>
        {props.note !== undefined && <dd className="mt-0.5 text-sm text-muted-foreground">{props.note}</dd>}
      </div>
    </div>
  );
}
