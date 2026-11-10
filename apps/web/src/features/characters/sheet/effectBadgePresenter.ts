import {
  type ConditionKey,
  type DeathSaveStatus,
  EFFECT_CONDITIONS,
  type Effect,
  type EffectCondition,
  type EffectSource,
} from '@dnd/domain';
import { effectText } from '../../items/editor/effectLabels';
import { durationText, effectName } from './sheetPresenter';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export type EffectIcon = Exclude<EffectSource, 'condition'> | ConditionKey;

/** Ein Zeichen links am Bild und was sein Popover zeigt */
export interface EffectBadge {
  readonly key: string;
  /** null bei dem, was aus dem Spielstand folgt (bewusstlos bei 0 TP) und sich darum nicht beenden lässt */
  readonly effectId: string | null;
  readonly name: string;
  readonly icon: EffectIcon;
  readonly tone: 'buff' | 'condition';
  /** Die Restdauer als CSS-Hintergrund; null, wenn keine Runden laufen */
  readonly ring: string | null;
  readonly duration: string | null;
  /** Für knappe Anzeigen wie die Kampftabelle */
  readonly roundsLeft: number | null;
  readonly casterName: string | null;
  readonly concentration: boolean;
  readonly lines: readonly string[];
}

export function effectBadges(
  input: { readonly effects: readonly Effect[]; readonly dying: DeathSaveStatus | null },
  t: Translate,
): EffectBadge[] {
  const badges = input.effects.map((effect) => badgeOf(effect, t));
  return isUnconsciousFromHitPoints(input) ? [...badges, unconsciousBadge(t)] : badges;
}

export interface ConditionOption {
  readonly condition: EffectCondition;
  readonly name: string;
}

/** Was das Menü „Zustand“ anbietet: alphabetisch und ohne das, was schon anliegt */
export function conditionOptions(effects: readonly Effect[], t: Translate): ConditionOption[] {
  return EFFECT_CONDITIONS.filter((condition) => !effects.some((effect) => effect.condition === condition))
    .map((condition) => ({ condition, name: t(`characters.sheet.conditionNames.${condition}`) }))
    .sort((first, second) => first.name.localeCompare(second.name, 'de'));
}

/** Nur was ein anderer gewirkt hat, wird angekündigt. */
export function effectsFromOthers(effects: readonly Effect[], ownName: string): readonly Effect[] {
  return effects.filter(({ casterName }) => casterName !== undefined && casterName !== ownName);
}

function badgeOf(effect: Effect, t: Translate): EffectBadge {
  const { condition } = effect;
  return {
    key: effect.id,
    effectId: effect.id,
    name: effectName(effect, t),
    icon: condition ?? iconOfSource(effect.source),
    tone: condition === undefined ? 'buff' : 'condition',
    ring: ringOf(effect),
    duration: badgeDuration(effect, t),
    roundsLeft: effect.duration.kind === 'rounds' ? effect.duration.remaining : null,
    casterName: effect.casterName ?? null,
    concentration: effect.concentrationOf !== undefined,
    lines: [...conditionLine(effect, t), ...effect.changes.map((change) => effectText(change, t))],
  };
}

/** Legt ein Zauber einen Zustand, nennt das Popover ihn als Wirkung. */
function conditionLine({ condition, source }: Effect, t: Translate): readonly string[] {
  return condition === undefined || source === 'condition' ? [] : [t(`characters.sheet.conditionNames.${condition}`)];
}

function iconOfSource(source: EffectSource): EffectIcon {
  return source === 'condition' ? 'custom' : source;
}

function ringOf({ duration, condition }: Effect): string | null {
  if (duration.kind !== 'rounds') {
    return null;
  }
  const share = Math.round((duration.remaining / duration.total) * 100);
  const color = condition === undefined ? 'var(--primary)' : 'var(--condition-foreground)';
  return `conic-gradient(${color} 0 ${share}%, var(--border) ${share}% 100%)`;
}

function badgeDuration(effect: Effect, t: Translate): string {
  const { duration } = effect;
  return duration.kind === 'rounds'
    ? t('characters.effects.rounds', { remaining: duration.remaining, total: duration.total })
    : durationText(effect, t);
}

/** Bei 0 TP ist der Charakter bewusstlos, solange er lebt (auch stabil). */
function isUnconsciousFromHitPoints(input: {
  readonly effects: readonly Effect[];
  readonly dying: DeathSaveStatus | null;
}): boolean {
  return (
    input.dying !== null &&
    input.dying !== 'dead' &&
    !input.effects.some((effect) => effect.condition === 'unconscious')
  );
}

function unconsciousBadge(t: Translate): EffectBadge {
  return {
    key: 'unconscious',
    effectId: null,
    name: t('characters.sheet.conditionNames.unconscious'),
    icon: 'unconscious',
    tone: 'condition',
    ring: null,
    duration: null,
    roundsLeft: null,
    casterName: null,
    concentration: false,
    lines: [],
  };
}
