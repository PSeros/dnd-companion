import type { MonsterSpeeds } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { speedText } from '../presenters/characterOptionLabels';
import { specialSpeeds } from '../presenters/monsterLabels';
import { MOVEMENT_ICONS } from './movementIcons';

/** Jede Bewegungsart als Zeichen mit Wert; die Infobox nennt beim Überfahren, was das Zeichen bedeutet. */
export function MovementSpeeds(props: {
  readonly speeds: MonsterSpeeds;
  readonly hover?: boolean;
  readonly itemClassName?: string;
}) {
  const t = useTranslations('monsters');
  const speeds = [{ mode: 'walk' as const, text: speedText(props.speeds.walk) }, ...specialSpeeds(props.speeds)];
  return (
    <>
      {speeds.map(({ mode, text }) => {
        const Icon = MOVEMENT_ICONS[mode];
        const name = t(`movement.${mode}`);
        const label = mode === 'fly' && props.hover === true ? `${name} (${t('hover')})` : name;
        return (
          <Tooltip key={mode}>
            <TooltipTrigger asChild>
              <span className={cn('inline-flex cursor-help items-center gap-1', props.itemClassName)}>
                <Icon aria-hidden className="size-3.5 text-muted-foreground" />
                <span className="sr-only">{label}</span>
                {text}
              </span>
            </TooltipTrigger>
            <TooltipContent>
              {label} {text}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </>
  );
}
