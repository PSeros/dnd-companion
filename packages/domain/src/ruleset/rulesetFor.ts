import type { Edition } from '../campaign/edition';
import type { Ruleset } from './ruleset';
import { RULESET_2014 } from './ruleset2014';
import { RULESET_2024 } from './ruleset2024';

export function rulesetFor(edition: Edition): Ruleset {
  switch (edition) {
    case '2014':
      return RULESET_2014;
    case '2024':
      return RULESET_2024;
  }
}
