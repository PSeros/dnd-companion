import type { MonsterSummary } from '@dnd/application';
import { Heart, Shield } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { speedText } from '../presenters/characterOptionLabels';
import { challengeText, specialSpeeds } from '../presenters/monsterLabels';
import { EntryBadges } from './EntryBadges';
import { MOVEMENT_ICONS } from './movementIcons';

const ROW = 'grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:px-5';
const COLUMNS = 'md:grid-cols-[minmax(0,1fr)_4.5rem_3.5rem_3.5rem_4.5rem_minmax(0,12rem)]';

export function MonsterRows({ monsters }: { readonly monsters: readonly MonsterSummary[] }) {
  return monsters.map((monster) => <MonsterRow key={monster.id} monster={monster} />);
}

export function MonsterColumnTitles() {
  const t = useTranslations('monsters.columns');
  return (
    <li
      aria-hidden
      className={`${ROW} ${COLUMNS} hidden py-2 text-xs tracking-wider text-muted-foreground uppercase md:grid`}
    >
      <span />
      <span>{t('challenge')}</span>
      <span>{t('armorClass')}</span>
      <span>{t('hitPoints')}</span>
      <span>{t('speed')}</span>
      <span>{t('specialSpeed')}</span>
    </li>
  );
}

function MonsterRow({ monster }: { readonly monster: MonsterSummary }) {
  const t = useTranslations();
  const href = compendiumHref({ kind: 'monster', slug: monster.slug, edition: monster.edition });
  const Walk = MOVEMENT_ICONS.walk;
  return (
    <li className={`${ROW} ${COLUMNS}`}>
      <div className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2">
          <Link
            href={href as Route}
            className="font-medium text-heading underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground hover:decoration-primary"
          >
            {monster.name}
          </Link>
          <EntryBadges edition={monster.edition} source={monster.source} showEdition />
        </span>
        <p className="truncate text-xs text-muted-foreground">{monster.typeText}</p>
      </div>
      <span className="justify-self-end rounded-full border border-buff-border bg-secondary px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-secondary-foreground md:justify-self-start">
        {challengeText(monster.challengeRating, t)}
      </span>
      <span className="hidden items-center gap-1.5 text-sm tabular-nums md:flex">
        <Shield aria-label={t('monsters.armorClass')} className="size-3.5 text-buff-foreground" />
        {monster.armorClass}
      </span>
      <span className="hidden items-center gap-1.5 text-sm tabular-nums md:flex">
        <Heart aria-label={t('monsters.hitPoints')} className="size-3.5 text-destructive" />
        {monster.hitPoints}
      </span>
      <span className="hidden items-center gap-1.5 text-sm text-muted-foreground md:flex">
        <Walk aria-label={t('monsters.movement.walk')} className="size-3.5" />
        {speedText(monster.speeds.walk)}
      </span>
      <span className="hidden flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted-foreground md:flex">
        {specialSpeeds(monster.speeds).map(({ mode, text }) => {
          const Icon = MOVEMENT_ICONS[mode];
          return (
            <span key={mode} className="inline-flex items-center gap-1" title={t(`monsters.movement.${mode}`)}>
              <Icon aria-label={t(`monsters.movement.${mode}`)} className="size-3.5" />
              {text}
              {mode === 'fly' && monster.hover && <span className="text-xs">({t('monsters.hover')})</span>}
            </span>
          );
        })}
      </span>
    </li>
  );
}
