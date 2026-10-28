import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';

export const CONDITION_KEYS = [
  'blinded',
  'charmed',
  'deafened',
  'exhaustion',
  'frightened',
  'grappled',
  'incapacitated',
  'invisible',
  'paralyzed',
  'petrified',
  'poisoned',
  'prone',
  'restrained',
  'stunned',
  'unconscious',
] as const;
export type ConditionKey = (typeof CONDITION_KEYS)[number];

/** Regeltext eines Zustands in einer Regelversion. */
export interface ConditionRule {
  readonly id: string;
  readonly slug: string;
  readonly key: ConditionKey;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  /** Markdown */
  readonly description: string;
}
