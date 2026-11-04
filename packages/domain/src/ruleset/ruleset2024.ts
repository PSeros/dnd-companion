import { statChange } from './changeBuilders';
import { casterLevelFor, thirdCasterOwnTableLevel } from './casterLevel';
import { CONDITION_MECHANICS_2024 } from './conditionMechanics';
import { assertValidExhaustionLevel } from './exhaustion';
import { activeWildShapeOf } from '../wildShape/wildShape';
import { WILD_SHAPE_STEPS_2024, wildShapeLimitsAt } from '../wildShape/wildShapeLimits';
import type { Ruleset } from './ruleset';

const MAX_CONCENTRATION_DC = 30;

export const RULESET_2024: Ruleset = {
  edition: '2024',
  casterLevel: (classes) =>
    casterLevelFor(classes, {
      ownTableLevel: ({ progression, level }) => {
        if (progression === 'half') {
          return Math.ceil(level / 2);
        }
        return progression === 'third' ? thirdCasterOwnTableLevel(level) : level;
      },
      roundShare: Math.ceil,
    }),
  hitDiceRegainedOnLongRest: (totalHitDice) => totalHitDice,
  concentrationSaveDc: (damage) => Math.min(MAX_CONCENTRATION_DC, Math.max(10, Math.floor(damage / 2))),
  /** Jede Stufe: −2 auf alle W20-Prüfungen und −1,5 m Bewegungsrate */
  exhaustionChanges: (level) => {
    assertValidExhaustionLevel(level);
    return level === 0
      ? []
      : [{ kind: 'd20Bonus', scope: {}, amount: -2 * level }, statChange('speed', 'add', -1.5 * level)];
  },
  conditionChanges: (condition) => CONDITION_MECHANICS_2024[condition],
  wildShapeLimits: (druidLevel) => wildShapeLimitsAt(WILD_SHAPE_STEPS_2024, druidLevel),
  /** Man behält die eigenen Trefferpunkte und erhält temporäre in Höhe der Druidenstufe (sie stapeln nicht). */
  wildShapeState: (state, { form, temporaryHitPoints }) => ({
    ...state,
    temporaryHitPoints: Math.max(state.temporaryHitPoints, temporaryHitPoints),
    wildShape: activeWildShapeOf(form, null),
  }),
};
