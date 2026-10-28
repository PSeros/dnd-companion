import type { EffectCondition } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import { advantageOn, autoFailSave, disadvantageOn, statChange } from './changeBuilders';

/**
 * Was ein Zustand an den eigenen Würfen und Werten der Kreatur ändert. Wirkungen auf andere
 * (z. B. „Angriffswürfe gegen dich sind im Vorteil“) stehen im Regeltext und werden nicht berechnet.
 */
export type ConditionMechanics = Readonly<Record<EffectCondition, readonly EffectChange[]>>;

const SPEED_ZERO = statChange('speed', 'set', 0);
const FAILS_PHYSICAL_SAVES = [autoFailSave('strength'), autoFailSave('dexterity')];
const SURPRISED = disadvantageOn({ test: 'initiative' });

export const CONDITION_MECHANICS_2014: ConditionMechanics = {
  blinded: [disadvantageOn({ test: 'attackRoll' })],
  charmed: [],
  deafened: [],
  frightened: [disadvantageOn({ test: 'abilityCheck' }), disadvantageOn({ test: 'attackRoll' })],
  grappled: [SPEED_ZERO],
  incapacitated: [],
  invisible: [advantageOn({ test: 'attackRoll' })],
  paralyzed: [SPEED_ZERO, ...FAILS_PHYSICAL_SAVES],
  petrified: [SPEED_ZERO, ...FAILS_PHYSICAL_SAVES, { kind: 'damageDefense', defense: 'resistance', damageType: 'all' }],
  poisoned: [disadvantageOn({ test: 'attackRoll' }), disadvantageOn({ test: 'abilityCheck' })],
  prone: [disadvantageOn({ test: 'attackRoll' })],
  restrained: [
    SPEED_ZERO,
    disadvantageOn({ test: 'attackRoll' }),
    disadvantageOn({ test: 'savingThrow', ability: 'dexterity' }),
  ],
  stunned: [SPEED_ZERO, ...FAILS_PHYSICAL_SAVES],
  unconscious: [SPEED_ZERO, ...FAILS_PHYSICAL_SAVES],
};

/** 2024: Kampfunfähige würfeln Initiative im Nachteil, Unsichtbare im Vorteil; Betäubt setzt die Bewegung nicht auf 0. */
export const CONDITION_MECHANICS_2024: ConditionMechanics = {
  ...CONDITION_MECHANICS_2014,
  incapacitated: [SURPRISED],
  invisible: [advantageOn({ test: 'initiative' }), advantageOn({ test: 'attackRoll' })],
  paralyzed: [SURPRISED, ...CONDITION_MECHANICS_2014.paralyzed],
  petrified: [SURPRISED, ...CONDITION_MECHANICS_2014.petrified],
  stunned: [SURPRISED, ...FAILS_PHYSICAL_SAVES],
  unconscious: [SURPRISED, ...CONDITION_MECHANICS_2014.unconscious],
};

/** Zustände, die Kampfunfähig einschließen, beenden in beiden Regelversionen die Konzentration. */
const INCAPACITATING: readonly EffectCondition[] = [
  'incapacitated',
  'paralyzed',
  'petrified',
  'stunned',
  'unconscious',
];

export function endsConcentration(condition: EffectCondition): boolean {
  return INCAPACITATING.includes(condition);
}
