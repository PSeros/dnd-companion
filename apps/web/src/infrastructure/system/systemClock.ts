import type { Clock } from '@dnd/application';

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
