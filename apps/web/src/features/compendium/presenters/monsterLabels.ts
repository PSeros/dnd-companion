import {
  type Ability,
  abilityModifier,
  challengeRatingText,
  type Monster,
  type MonsterDamage,
  MOVEMENT_MODES,
  type MovementMode,
} from '@dnd/domain';
import { speedText } from './characterOptionLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export type SpecialMovement = Exclude<MovementMode, 'walk'>;

/** Fliegen, Schwimmen, Klettern, Graben – alles außer der Schrittbewegungsrate, in Regelwerk-Reihenfolge */
export function specialSpeeds(
  speeds: Readonly<Partial<Record<MovementMode, number>>>,
): { readonly mode: SpecialMovement; readonly text: string }[] {
  return MOVEMENT_MODES.flatMap((mode) => {
    const meters = mode === 'walk' ? undefined : speeds[mode];
    return mode === 'walk' || meters === undefined ? [] : [{ mode, text: speedText(meters) }];
  });
}

/** „(natürliche Rüstung)“ → „natürliche Rüstung“; Zusätze mit mehr als einer Klammer bleiben, wie sie sind. */
export function armorNoteText(note: string | null): string | null {
  return note === null ? null : (/^\(([^()]*)\)$/.exec(note)?.[1] ?? note);
}

/** „HG 1/4“ */
export function challengeText(challengeRating: number, t: Translate): string {
  return t('monsters.challenge', { value: challengeRatingText(challengeRating) });
}

/** „Versklaven (3-mal täglich)“ → Name und Zusatz, damit der Zusatz als Markierung erscheinen kann */
export function traitHeading(name: string): { readonly name: string; readonly note: string | null } {
  const match = /^(.+?) \(([^()]+)\)$/.exec(name);
  return match === null ? { name, note: null } : { name: match[1] ?? name, note: match[2] ?? null };
}

/** „15 (3W6+5) Wucht“, „1 Stich“ – mit echtem Minuszeichen */
export function damageText(damage: MonsterDamage, t: Translate): string {
  const dice = damage.dice === null ? '' : ` (${damage.dice.replace('-', '−')})`;
  return `${damage.average}${dice} ${t(`items.damageTypes.${damage.type}`)}`;
}

/** Ein Rettungswurf über dem Modifikator verrät die Übung. */
export function isProficientSave(monster: Pick<Monster, 'abilities' | 'savingThrows'>, ability: Ability): boolean {
  return monster.savingThrows[ability] > abilityModifier(monster.abilities[ability]);
}
