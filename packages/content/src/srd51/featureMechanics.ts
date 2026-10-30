import {
  add,
  column,
  type CuratedMechanics,
  expertiseChoice,
  fixed,
  onSheet,
  onWeapon,
  optionChoice,
  steps,
  swappableOptionChoice,
  unarmored,
} from '../features/featureMechanics';

/**
 * Mechanik der SRD-5.1-Merkmale, die sich nicht aus dem Text lesen lässt. Die Kampfstile bekommen ihre Wahl beim
 * Lesen (jede Klasse ihre Liste); hier steht, was die einzelnen Stile bewirken.
 */
export const SRD51_FEATURE_MECHANICS: CuratedMechanics = {
  'Champion|Weiterer Kampfstil': optionChoice('Kampfstil', fixed(1)),
  'Kampfstil|Bogenschießen': { effects: [onWeapon('rangedWeapon', { attack: 2 })] },
  'Kampfstil|Duellieren': { effects: [onWeapon('oneHandedMeleeWeapon', { damage: 2 })] },
  'Kampfstil|Verteidigung': { effects: [onSheet(add('armorClass', 1), { when: 'wearingArmor' })] },
  'Hexenmeister|Schauerliche Anrufungen': swappableOptionChoice('Schauerliche Anrufung', column('Bekannte Anrufungen')),
  'Hexenmeister|Segen des Pakts': optionChoice('Segen des Pakts', fixed(1)),
  'Zauberer|Metamagie': optionChoice('Metamagie', steps([3, 2], [10, 3], [17, 4])),
  'Barde|Expertise': expertiseChoice(steps([3, 2], [10, 4])),
  'Schurke|Expertise': expertiseChoice(steps([1, 2], [6, 4])),
  'Barbar|Ungerüstete Verteidigung': {
    effects: [
      onSheet(unarmored('Ungerüstete Verteidigung', { base: 10, abilities: ['dexterity', 'constitution'] }), {
        when: 'noArmor',
      }),
    ],
  },
  'Mönch|Ungerüstete Verteidigung': {
    effects: [
      onSheet(unarmored('Ungerüstete Verteidigung', { base: 10, abilities: ['dexterity', 'wisdom'] }), {
        when: 'noArmorNoShield',
      }),
    ],
  },
  'Barbar|Schnelle Bewegung': { effects: [onSheet(add('speed', 3), { when: 'noHeavyArmor' })] },
  'Drakonische Blutlinie|Drakonische Widerstandskraft': {
    effects: [
      onSheet(add('hitPointMaximum', 1), { per: 'classLevel' }),
      onSheet(unarmored('Drakonische Widerstandskraft', { base: 13, abilities: ['dexterity'] }), { when: 'noArmor' }),
    ],
  },
  'Hügelzwerg|Zwergische Zähigkeit': { effects: [onSheet(add('hitPointMaximum', 1), { per: 'characterLevel' })] },
  'Drachenblütiger|Odemwaffe': { uses: { count: { kind: 'fixed', count: 1 }, recharge: 'shortRest' } },
};
