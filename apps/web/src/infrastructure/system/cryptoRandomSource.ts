import { randomInt } from 'node:crypto';
import type { RandomSource } from '@dnd/application';

export class CryptoRandomSource implements RandomSource {
  integerBetween(min: number, max: number): number {
    return randomInt(min, max + 1);
  }
}
