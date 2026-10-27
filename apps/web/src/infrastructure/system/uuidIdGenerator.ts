import { randomUUID } from 'node:crypto';
import type { IdGenerator } from '@dnd/application';

export class UuidIdGenerator implements IdGenerator {
  next(): string {
    return randomUUID();
  }
}
