import type { CampaignHeroes, HeroStats, HeroView } from '@dnd/application';
import type { Edition } from '@dnd/domain';
import { Plus } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { characterLine } from '../../characters/characterLabels';
import { AssignCharacterForm } from '../../characters/components/AssignCharacterForm';
import { PortraitImage } from '../../characters/components/PortraitImage';
import { SHEET_PARAM, SHEET_TABS } from '../../characters/sheet/sheetPresenter';
import { signed } from '../../characters/wizard/wizardLabels';
import { heroProfileHref, profileTeaser } from './heroPresenter';

/** Variante A: große Bildkarten; die letzte Karte bringt einen eigenen Charakter ein. */
export function HeroGallery(props: {
  readonly campaignId: string;
  readonly edition: Edition;
  readonly heroes: CampaignHeroes;
}) {
  const t = useTranslations('campaigns.heroes');
  const { heroes } = props.heroes;
  return (
    <div className="space-y-4">
      {heroes.length === 0 && <p className="text-muted-foreground">{t('empty')}</p>}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] sm:gap-4">
        {heroes.map((hero) => (
          <HeroCard key={hero.summary.id} campaignId={props.campaignId} hero={hero} />
        ))}
        <BringCard campaignId={props.campaignId} edition={props.edition} heroes={props.heroes} />
      </ul>
    </div>
  );
}

function HeroCard({ campaignId, hero }: { readonly campaignId: string; readonly hero: HeroView }) {
  const t = useTranslations('campaigns.heroes');
  const { summary } = hero;
  return (
    <li
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border bg-card',
        hero.own ? 'border-buff-border' : 'hover:border-primary/40',
      )}
    >
      <Link
        href={heroProfileHref(campaignId, summary.id) as Route}
        className="relative block aspect-[3/4] bg-gradient-to-br from-secondary to-card"
      >
        <PortraitImage character={summary} alt="" iconClassName="size-20 sm:size-24" />
        {hero.own && (
          <span className="absolute top-3 left-3 rounded-full border border-buff-border bg-secondary px-2 py-0.5 text-[11px] text-buff-foreground">
            {t('yours')}
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent px-3.5 pt-12 pb-3">
          <span className="block font-display text-lg leading-tight font-semibold text-heading">{summary.name}</span>
          <span className="mt-0.5 block text-xs text-foreground/85">{characterLine(summary)}</span>
          <span className="block text-xs text-muted-foreground">
            {t('playedBy', { name: hero.playerName ?? t('unknownPlayer') })}
          </span>
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-3.5">
        {hero.stats === null ? <ProfileTeaser profile={hero.profile} /> : <StatsBlock stats={hero.stats} />}
        {(hero.own || hero.stats !== null) && <HeroLinks campaignId={campaignId} hero={hero} />}
      </div>
    </li>
  );
}

function ProfileTeaser({ profile }: { readonly profile: string }) {
  const t = useTranslations('campaigns.heroes');
  return (
    <p className={cn('line-clamp-3 text-sm leading-relaxed', profile === '' && 'text-muted-foreground')}>
      {profile === '' ? t('noProfile') : profileTeaser(profile)}
    </p>
  );
}

/** Eigener Charakter: Bogen und Profil bearbeiten; die Spielleitung: Bogen und Profil */
function HeroLinks({ campaignId, hero }: { readonly campaignId: string; readonly hero: HeroView }) {
  const t = useTranslations('campaigns.heroes');
  const sheetHref = `/characters/${hero.summary.id}`;
  const profileHref = hero.own
    ? `${sheetHref}?${SHEET_PARAM.tab}=${SHEET_TABS.profile}`
    : heroProfileHref(campaignId, hero.summary.id);
  return (
    <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 text-sm">
      <Link href={sheetHref as Route} className="text-buff-foreground underline-offset-4 hover:underline">
        {t('openSheet')}
      </Link>
      <Link href={profileHref as Route} className="text-buff-foreground underline-offset-4 hover:underline">
        {hero.own ? t('editProfile') : t('profile')}
      </Link>
    </div>
  );
}

/** Für die Spielleitung: TP-Balken, RK, Initiative und passive Wahrnehmung */
function StatsBlock({ stats }: { readonly stats: HeroStats }) {
  const t = useTranslations('campaigns.heroes');
  const percent = Math.round((stats.hitPoints / Math.max(1, stats.hitPointMaximum)) * 100);
  return (
    <div className="space-y-2.5">
      <div>
        <p className="flex justify-between text-xs text-muted-foreground">
          {t('hitPoints')}
          <span className="font-semibold text-heading tabular-nums">
            {stats.hitPoints} / {stats.hitPointMaximum}
          </span>
        </p>
        <div className="mt-1 h-1.5 rounded-full bg-border">
          <div className="h-1.5 rounded-full bg-destructive" style={{ width: `${percent}%` }} />
        </div>
      </div>
      <dl className="grid grid-cols-3 gap-1.5 text-center">
        {[
          [t('armorClass'), String(stats.armorClass)],
          [t('initiative'), signed(stats.initiative)],
          [t('passivePerception'), String(stats.passivePerception)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border py-1.5">
            <dt className="text-[10px] text-muted-foreground">{label}</dt>
            <dd className="font-semibold text-heading">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function BringCard(props: { readonly campaignId: string; readonly edition: Edition; readonly heroes: CampaignHeroes }) {
  const t = useTranslations('campaigns.heroes.bring');
  const { bringable } = props.heroes;
  return (
    <li className="col-span-2 flex flex-col justify-center gap-3 rounded-2xl border border-dashed border-buff-border bg-secondary/20 p-5 sm:col-span-1">
      <h3 className="font-display text-lg font-semibold text-heading">{t('title')}</h3>
      {bringable.length === 0 ? (
        <>
          <p className="text-sm text-muted-foreground">{t('none', { edition: props.edition })}</p>
          <Link
            href={'/characters/new' as Route}
            className="inline-flex items-center gap-1.5 text-sm text-buff-foreground underline-offset-4 hover:underline"
          >
            <Plus aria-hidden className="size-4" />
            {t('create')}
          </Link>
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">{t('hint', { edition: props.edition })}</p>
          <AssignCharacterForm
            fixed={{ name: 'campaignId', value: props.campaignId }}
            choice={{
              name: 'characterId',
              label: t('label'),
              options: bringable.map((character) => ({
                value: character.id,
                label: [character.name, characterLine(character)].filter((part) => part !== '').join(' – '),
              })),
            }}
            submit={t('submit')}
          />
        </>
      )}
    </li>
  );
}
