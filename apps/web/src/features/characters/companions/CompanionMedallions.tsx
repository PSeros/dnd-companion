'use client';

import { Moon, Shield, Skull } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { ChangeButton } from '../spells/ChangeButton';
import { MovementSpeeds } from '../../compendium/components/MovementSpeeds';
import { CompanionIconView } from './CompanionIconView';
import { CompanionMemberPanel } from './CompanionMemberPanel';
import { type CompanionMedallion, companionHref, ringBackground } from './companionPresenter';

/** Mehr passen nicht neben das Bild; der Rest steht im Reiter. */
const VISIBLE_MEDALLIONS = 5;

/** Die Gefährten als Medaillons am Bild: Ring = TP, golden = temporäre TP; ein Klick öffnet die Schnellansicht. */
export function CompanionMedallions(props: {
  readonly characterId: string;
  readonly medallions: readonly CompanionMedallion[];
}) {
  const t = useTranslations('characters.companions');
  const { medallions, characterId } = props;
  const visible = medallions.slice(0, VISIBLE_MEDALLIONS);
  const hidden = medallions.slice(VISIBLE_MEDALLIONS);
  const firstHidden = hidden[0]?.members[0];
  return (
    <div role="group" aria-label={t('label')} className="absolute top-16 right-3 flex flex-col items-center gap-3">
      {visible.map((medallion) => (
        <Medallion key={medallion.key} characterId={characterId} medallion={medallion} />
      ))}
      {firstHidden !== undefined && (
        <Link
          href={companionHref(characterId, firstHidden.id)}
          scroll={false}
          className="flex size-11 items-center justify-center rounded-full border border-buff-border bg-background/80 text-sm font-semibold text-buff-foreground hover:bg-secondary"
        >
          {t('more', { count: hidden.length })}
        </Link>
      )}
    </div>
  );
}

function Medallion(props: { readonly characterId: string; readonly medallion: CompanionMedallion }) {
  const t = useTranslations('characters.companions');
  const { medallion } = props;
  const count = medallion.members.length;
  return (
    <Popover>
      <PopoverTrigger
        aria-label={t('medallion', { name: count > 1 ? t('group', { count, name: medallion.name }) : medallion.name })}
        className="relative size-14 rounded-full p-[3px] shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none data-[state=open]:ring-2 data-[state=open]:ring-primary"
        style={{ background: ringBackground(medallion.ring) }}
      >
        <span
          className={cn(
            'flex size-full items-center justify-center rounded-full bg-secondary',
            count > 1 && 'border border-dashed border-buff-border',
            medallion.status === 'fallen' && 'opacity-55 grayscale',
          )}
        >
          <CompanionIconView icon={medallion.icon} className="size-6 text-buff-foreground" />
        </span>
        <MedallionBadge medallion={medallion} />
      </PopoverTrigger>
      <PopoverContent side="left" align="start" className="w-80 space-y-3 rounded-2xl border-buff-border">
        <QuickView characterId={props.characterId} medallion={medallion} />
      </PopoverContent>
    </Popover>
  );
}

function MedallionBadge({ medallion }: { readonly medallion: CompanionMedallion }) {
  const count = medallion.members.length;
  const badge = 'absolute -right-1.5 -bottom-1 flex h-5 min-w-5 items-center justify-center rounded-full';
  if (medallion.status === 'fallen') {
    return (
      <span className={cn(badge, 'border border-condition-border bg-condition text-condition-foreground')}>
        <Skull aria-hidden className="size-3" />
      </span>
    );
  }
  return count > 1 ? (
    <span className={cn(badge, 'bg-primary px-1.5 text-xs font-bold text-primary-foreground')}>×{count}</span>
  ) : null;
}

/** Wesen, RK, Bewegung und die TP-Knöpfe; alles Weitere steht im Reiter. */
function QuickView(props: { readonly characterId: string; readonly medallion: CompanionMedallion }) {
  const t = useTranslations();
  const { medallion, characterId } = props;
  const { creature } = medallion;
  return (
    <>
      <p className="min-w-0 font-display text-lg font-semibold break-words text-heading">{creature.name}</p>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="inline-flex items-center gap-1" title={t('characters.companions.armorClass')}>
          <Shield aria-hidden className="size-3.5 text-buff-foreground" />
          {creature.armorClass}
        </span>
        <span className="flex flex-wrap gap-x-2 gap-y-1 text-muted-foreground">
          <MovementSpeeds speeds={creature.speeds} hover={creature.hover} />
        </span>
      </p>
      <CompanionMemberPanel characterId={characterId} medallion={medallion} place="card" />
      <Link
        href={companionHref(characterId, creature.id)}
        scroll={false}
        className="block text-center text-sm text-muted-foreground hover:text-foreground"
      >
        {t('characters.companions.statBlock')}
      </Link>
      <ChangeButton
        characterId={characterId}
        request={{ kind: 'companions', change: { kind: 'dismiss', creatureId: creature.id } }}
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border text-sm hover:bg-secondary"
      >
        <Moon aria-hidden className="size-4" />
        {t('characters.companions.dismiss')}
      </ChangeButton>
    </>
  );
}
