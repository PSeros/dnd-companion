'use client';

import type { EncounterCondition } from '@dnd/application';
import type { Effect } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { type EffectBadge, effectBadges } from '../../characters/sheet/effectBadgePresenter';
import { EFFECT_ICONS } from '../../characters/sheet/effectIcons';
import { cn } from '@/lib/utils';
import { rowConditions, type RowEffect, rowEffects, rowExhaustion } from '../encounterPresenter';

/** Unter Name und Werten über die ganze Breite, die Namensspalte allein ist zu schmal */
const ROW_LINE = 'col-span-4 col-start-3 flex flex-wrap gap-x-3 pl-0.5 text-xs';

function StatusLine(props: { readonly items: readonly RowEffect[]; readonly color: string }) {
  return props.items.length === 0 ? null : (
    <span className={cn(ROW_LINE, props.color)}>
      {props.items.map(({ key, text, icon }) => {
        const Icon = EFFECT_ICONS[icon];
        return (
          <span key={key} className="inline-flex items-center gap-1 whitespace-nowrap">
            <Icon aria-hidden className="size-3 shrink-0" />
            {text}
          </span>
        );
      })}
    </span>
  );
}

/** Nur zum Lesen: Beenden kann eine Wirkung der Besitzer auf seinem Bogen. */
export function RowEffects({ effects }: { readonly effects: readonly Effect[] }) {
  const t = useTranslations();
  return <StatusLine items={rowEffects(effects, t)} color="text-buff-foreground" />;
}

export function RowConditions(props: {
  readonly conditions: readonly EncounterCondition[];
  /** Nur Helden tragen eine Stufe. */
  readonly exhaustion: number;
}) {
  const t = useTranslations();
  return (
    <StatusLine
      items={[...rowConditions(props.conditions), ...rowExhaustion(props.exhaustion, t)]}
      color="text-condition-foreground"
    />
  );
}

export function EffectDetails({ effects }: { readonly effects: readonly Effect[] }) {
  const t = useTranslations();
  const badges = effectBadges({ effects, dying: null }, t);
  return badges.length === 0 ? null : (
    <ul aria-label={t('characters.sheet.effects')} className="space-y-2.5 text-sm">
      {badges.map((badge) => (
        <EffectDetail key={badge.key} badge={badge} />
      ))}
    </ul>
  );
}

function EffectDetail({ badge }: { readonly badge: EffectBadge }) {
  const t = useTranslations('characters.effects');
  const Icon = EFFECT_ICONS[badge.icon];
  return (
    <li>
      <p className="flex items-baseline justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-buff-foreground">
          <Icon aria-hidden className="size-3.5 shrink-0" />
          {badge.name}
        </span>
        {badge.duration !== null && (
          <span className="text-xs whitespace-nowrap text-muted-foreground">{badge.duration}</span>
        )}
      </p>
      {badge.lines.map((line) => (
        <p key={line} className="text-muted-foreground">
          {line}
        </p>
      ))}
      {badge.casterName !== null && <p className="text-muted-foreground">{t('from', { name: badge.casterName })}</p>}
    </li>
  );
}
