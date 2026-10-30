import type { CharacterBuild, CustomAdjustment } from './characterBuild';

export const MAX_ADJUSTMENT_NAME_LENGTH = 80;
export const MAX_ADJUSTMENTS = 30;

export class InvalidAdjustmentError extends Error {
  constructor() {
    super(`Eine eigene Anpassung braucht einen Namen mit 1 bis ${MAX_ADJUSTMENT_NAME_LENGTH} Zeichen`);
    this.name = 'InvalidAdjustmentError';
  }
}

export class TooManyAdjustmentsError extends Error {
  constructor() {
    super(`Höchstens ${MAX_ADJUSTMENTS} eigene Anpassungen`);
    this.name = 'TooManyAdjustmentsError';
  }
}

export function withAdjustment(build: CharacterBuild, adjustment: CustomAdjustment): CharacterBuild {
  const name = adjustment.name.trim();
  if (name === '' || name.length > MAX_ADJUSTMENT_NAME_LENGTH) {
    throw new InvalidAdjustmentError();
  }
  if (build.adjustments.length >= MAX_ADJUSTMENTS) {
    throw new TooManyAdjustmentsError();
  }
  return { ...build, adjustments: [...build.adjustments, { ...adjustment, name }] };
}

export function withoutAdjustment(build: CharacterBuild, id: string): CharacterBuild {
  return { ...build, adjustments: build.adjustments.filter((adjustment) => adjustment.id !== id) };
}
