'use client';

import {
  ArrowDownToLine,
  Ban,
  CircleDot,
  Crosshair,
  Droplet,
  EarOff,
  EyeOff,
  Gem,
  Ghost,
  Grab,
  Heart,
  Link2,
  type LucideIcon,
  Moon,
  Mountain,
  Snowflake,
  Sparkles,
  VenetianMask,
  ZapOff,
} from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { ChangeButton } from '../spells/ChangeButton';
import type { EffectBadge, EffectIcon } from './effectBadgePresenter';

/** Mehr passen nicht neben das Bild; alle stehen in der Übersicht. */
const VISIBLE_BADGES = 5;

const ICONS: Readonly<Record<EffectIcon, LucideIcon>> = {
  spell: Sparkles,
  feature: Crosshair,
  item: Gem,
  custom: CircleDot,
  blinded: EyeOff,
  charmed: Heart,
  deafened: EarOff,
  frightened: Ghost,
  grappled: Grab,
  incapacitated: Ban,
  invisible: VenetianMask,
  paralyzed: Snowflake,
  petrified: Mountain,
  poisoned: Droplet,
  prone: ArrowDownToLine,
  restrained: Link2,
  stunned: ZapOff,
  unconscious: Moon,
};

const TONES = {
  buff: { face: 'bg-secondary text-buff-foreground', border: 'border-buff-border' },
  condition: { face: 'bg-condition text-condition-foreground', border: 'border-condition-border' },
} as const;

/** Die aktiven Wirkungen links am Bild: Ring = Restdauer, rot = Zustand; ein Klick öffnet die Einzelheiten. */
export function EffectBadges(props: {
  readonly characterId: string;
  readonly badges: readonly EffectBadge[];
  /** Oben links sitzt schon etwas (Name in Tiergestalt, „Tot“): dann beginnen die Zeichen darunter. */
  readonly belowTopLeft: boolean;
}) {
  const t = useTranslations('characters');
  const { badges, characterId } = props;
  const hidden = badges.length - VISIBLE_BADGES;
  if (badges.length === 0) {
    return null;
  }
  return (
    <div
      role="group"
      aria-label={t('sheet.effects')}
      className={cn('absolute left-3 z-10 flex flex-col items-center gap-2.5', props.belowTopLeft ? 'top-14' : 'top-3')}
    >
      {badges.slice(0, VISIBLE_BADGES).map((badge) => (
        <Badge key={badge.key} characterId={characterId} badge={badge} />
      ))}
      {hidden > 0 && (
        <Link
          href={`/characters/${characterId}` as Route}
          scroll={false}
          className="flex size-12 items-center justify-center rounded-full border border-buff-border bg-background/80 text-sm font-semibold text-buff-foreground hover:bg-secondary"
        >
          {t('effects.more', { count: hidden })}
        </Link>
      )}
    </div>
  );
}

function Badge(props: { readonly characterId: string; readonly badge: EffectBadge }) {
  const t = useTranslations('characters.effects');
  const { badge } = props;
  const tone = TONES[badge.tone];
  const Icon = ICONS[badge.icon];
  return (
    <Popover>
      <PopoverTrigger
        aria-label={t('open', { name: badge.name })}
        className={cn(
          'size-12 rounded-full shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none data-[state=open]:ring-2 data-[state=open]:ring-primary',
          badge.ring === null ? cn('border-2', tone.border) : 'p-[3px]',
        )}
        style={badge.ring === null ? undefined : { background: badge.ring }}
      >
        <span className={cn('flex size-full items-center justify-center rounded-full', tone.face)}>
          <Icon aria-hidden className="size-5" />
        </span>
      </PopoverTrigger>
      <PopoverContent side="right" align="start" className="w-72 space-y-2.5 rounded-2xl border-buff-border">
        <BadgeDetails characterId={props.characterId} badge={badge} />
      </PopoverContent>
    </Popover>
  );
}

function BadgeDetails(props: { readonly characterId: string; readonly badge: EffectBadge }) {
  const t = useTranslations('characters.effects');
  const { badge, characterId } = props;
  const origin = [
    ...(badge.casterName === null ? [] : [t('from', { name: badge.casterName })]),
    ...(badge.concentration ? [t('concentration')] : []),
  ].join(' · ');
  return (
    <>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 font-display text-lg font-semibold break-words text-heading">{badge.name}</p>
        {badge.duration !== null && (
          <span className="text-xs whitespace-nowrap text-buff-foreground">{badge.duration}</span>
        )}
      </div>
      {origin !== '' && <p className="text-sm text-muted-foreground">{origin}</p>}
      {badge.lines.length > 0 && (
        <ul className="space-y-0.5 text-sm">
          {badge.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
      {badge.effectId !== null && (
        <ChangeButton
          characterId={characterId}
          request={{ kind: 'state', change: { kind: 'endEffect', effectId: badge.effectId } }}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border text-sm hover:bg-secondary"
        >
          {t('end')}
        </ChangeButton>
      )}
    </>
  );
}
