import type { ArmorCondition } from '../compendium/feature';

/** Was am Körper getragen wird – für Wirkungen, die an der Rüstung hängen */
export interface WornArmor {
  readonly body: 'light' | 'medium' | 'heavy' | null;
  readonly shield: boolean;
}

export const NO_ARMOR: WornArmor = { body: null, shield: false };

/** Ohne Bedingung gilt eine Wirkung immer. */
export function armorConditionMet(condition: ArmorCondition | undefined, armor: WornArmor): boolean {
  switch (condition) {
    case undefined:
      return true;
    case 'wearingArmor':
      return armor.body !== null;
    case 'noArmor':
      return armor.body === null;
    case 'noArmorNoShield':
      return armor.body === null && !armor.shield;
    case 'noHeavyArmor':
      return armor.body !== 'heavy';
  }
}
