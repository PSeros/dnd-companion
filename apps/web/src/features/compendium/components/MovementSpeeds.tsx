import type { MonsterSpeeds, MovementMode, OtherSpeeds } from '@dnd/domain';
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
  const speeds = [{ mode: 'walk' as const, text: speedText(props.speeds.walk) }, ...specialSpeeds(props.speeds)];
  return (
    <>
      {speeds.map(({ mode, text }) => (
        <SpeedEntry key={mode} mode={mode} text={text} hover={props.hover === true} className={props.itemClassName} />
      ))}
    </>
  );
}

/** Nur Fliegen, Klettern, Schwimmen und Graben, etwa was ein Zauber dem Charakter gibt */
export function SpecialSpeeds(props: { readonly speeds: OtherSpeeds; readonly itemClassName?: string }) {
  return (
    <>
      {specialSpeeds(props.speeds).map(({ mode, text }) => (
        <SpeedEntry key={mode} mode={mode} text={text} hover={false} className={props.itemClassName} />
      ))}
    </>
  );
}

function SpeedEntry(props: {
  readonly mode: MovementMode;
  readonly text: string;
  readonly hover: boolean;
  readonly className: string | undefined;
}) {
  const t = useTranslations('monsters');
  const { mode, text } = props;
  const Icon = MOVEMENT_ICONS[mode];
  const name = t(`movement.${mode}`);
  const label = mode === 'fly' && props.hover ? `${name} (${t('hover')})` : name;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={cn('inline-flex cursor-help items-center gap-1', props.className)}>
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
}
