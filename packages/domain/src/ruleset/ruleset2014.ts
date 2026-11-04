import { disadvantageOn, statChange } from './changeBuilders';
import { casterLevelFor, thirdCasterOwnTableLevel } from './casterLevel';
import { CONDITION_MECHANICS_2014 } from './conditionMechanics';
import { assertValidExhaustionLevel } from './exhaustion';
import { activeWildShapeOf } from '../wildShape/wildShape';
import { WILD_SHAPE_STEPS_2014, wildShapeLimitsAt } from '../wildShape/wildShapeLimits';
import type { Ruleset } from './ruleset';

/** Die Erschöpfungsstufen wirken kumulativ; Stufe 6 (Tod) behandelt der Spielstand. */
const EXHAUSTION_2014 = [
  [disadvantageOn({ test: 'abilityCheck' })],
  [statChange('speed', 'multiply', 0.5)],
  [disadvantageOn({ test: 'attackRoll' }), disadvantageOn({ test: 'savingThrow' })],
  [statChange('hitPointMaximum', 'multiply', 0.5)],
  [statChange('speed', 'set', 0)],
];

export const RULESET_2014: Ruleset = {
  edition: '2014',
  casterLevel: (classes) =>
    casterLevelFor(classes, {
      ownTableLevel: ({ progression, level }) => {
        if (progression === 'half') {
          return level < 2 ? 0 : Math.ceil(level / 2);
        }
        return progression === 'third' ? thirdCasterOwnTableLevel(level) : level;
      },
      roundShare: Math.floor,
    }),
  hitDiceRegainedOnLongRest: (totalHitDice) => Math.max(1, Math.floor(totalHitDice / 2)),
  concentrationSaveDc: (damage) => Math.max(10, Math.floor(damage / 2)),
  exhaustionChanges: (level) => {
    assertValidExhaustionLevel(level);
    return EXHAUSTION_2014.slice(0, level).flat();
  },
  conditionChanges: (condition) => CONDITION_MECHANICS_2014[condition],
  wildShapeLimits: (druidLevel) => wildShapeLimitsAt(WILD_SHAPE_STEPS_2014, druidLevel),
  /** Man übernimmt die Trefferpunkte der Gestalt; die eigenen ruhen bis zur Rückverwandlung. */
  wildShapeState: (state, { form }) => ({
    ...state,
    wildShape: activeWildShapeOf(form, { current: form.hitPoints, maximum: form.hitPoints }),
  }),
};
