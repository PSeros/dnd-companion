import type { CastReach } from '@dnd/application';
import { healingBonusOf, type HealingCast } from '@dnd/domain';
import type { DialogHealing } from './rollPresenter';

/** Was der Dialog zur Heilung gerade enthält */
export interface HealingChoice {
  readonly targetIds: readonly string[];
  readonly healing: string;
  /** Je Ziel der Anteil am Vorrat, nur bei aufgeteilter Heilung */
  readonly healingShares: Readonly<Record<string, string>>;
}

/** Es fehlt der Betrag, ein Anteil, oder es ist mehr verteilt, als der Vorrat hergibt. */
export function missesHealing(healing: DialogHealing | null, choice: HealingChoice): boolean {
  if (healing === null) {
    return false;
  }
  return healing.sharedTotal === undefined
    ? wholeNumber(choice.healing) === null
    : choice.targetIds.some((id) => wholeNumber(choice.healingShares[id] ?? '') === null) ||
        sharedOut(choice) > healing.sharedTotal;
}

/** Wie viel vom Vorrat schon auf die gewählten Ziele verteilt ist */
export function sharedOut(choice: Pick<HealingChoice, 'targetIds' | 'healingShares'>): number {
  return choice.targetIds.reduce((sum, id) => sum + (wholeNumber(choice.healingShares[id] ?? '') ?? 0), 0);
}

/** Was der Server bei aufgeteilter Heilung je Ziel dazurechnet */
export function sharedBonusOf({ spellHealing }: DialogHealing, cast: HealingCast): number {
  return spellHealing === undefined ? 0 : healingBonusOf(spellHealing, cast);
}

export function healingAmountOf(healing: DialogHealing | null, choice: HealingChoice): Partial<CastReach> {
  if (healing?.sharedTotal !== undefined) {
    const healingShares = choice.targetIds.flatMap((targetId) => {
      const amount = wholeNumber(choice.healingShares[targetId] ?? '');
      return amount === null ? [] : [{ targetId, amount }];
    });
    return { healingShares };
  }
  const amount = wholeNumber(choice.healing);
  return healing === null || amount === null ? {} : { healing: amount };
}

/** Eine eingetippte ganze Zahl ab 1; sonst null */
export function wholeNumber(text: string): number | null {
  const value = Number(text);
  return text.trim() !== '' && Number.isInteger(value) && value >= 1 ? value : null;
}
