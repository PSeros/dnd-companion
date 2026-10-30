import {
  add,
  column,
  type CuratedMechanics,
  expertiseChoice,
  FIGHTING_STYLE_FEAT,
  fixed,
  onSheet,
  onWeapon,
  optionChoice,
  steps,
  swappableOptionChoice,
  unarmored,
} from '../features/featureMechanics';

/** Mechanik der SRD-5.2.1-Merkmale und -Talente, die sich nicht aus dem Text lesen lässt */
export const SRD521_FEATURE_MECHANICS: CuratedMechanics = {
  'Kämpfer|Kampfstil': FIGHTING_STYLE_FEAT,
  'Paladin|Kampfstil': FIGHTING_STYLE_FEAT,
  'Waldläufer|Kampfstil': FIGHTING_STYLE_FEAT,
  'Champion|Weiterer Kampfstil': FIGHTING_STYLE_FEAT,
  '|Bogenschießen': { effects: [onWeapon('rangedWeapon', { attack: 2 })] },
  '|Verteidigung': { effects: [onSheet(add('armorClass', 1), { when: 'wearingArmor' })] },
  '|Wachsam': {
    effects: [onSheet({ kind: 'd20Bonus', scope: { test: 'initiative' }, amount: 1 }, { per: 'proficiencyBonus' })],
  },
  'Hexenmeister|Schauerliche Anrufungen': swappableOptionChoice(
    'Schauerliche Anrufung',
    column('Schauerliche Anrufungen'),
  ),
  'Zauberer|Metamagie': optionChoice('Metamagie', steps([2, 2], [10, 4], [17, 6])),
  'Barde|Expertise': expertiseChoice(steps([2, 2], [9, 4])),
  'Schurke|Expertise': expertiseChoice(steps([1, 2], [6, 4])),
  'Waldläufer|Expertise': expertiseChoice(fixed(2)),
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
  'Drakonische Zauberei|Drakonische Widerstandskraft': {
    effects: [
      onSheet(add('hitPointMaximum', 1), { per: 'classLevel' }),
      onSheet(unarmored('Drakonische Widerstandskraft', { base: 10, abilities: ['dexterity', 'charisma'] }), {
        when: 'noArmor',
      }),
    ],
  },
  'Zwerg|Zwergische Zähigkeit': { effects: [onSheet(add('hitPointMaximum', 1), { per: 'characterLevel' })] },
  'Drachenblütiger|Odemwaffe': { uses: { count: { kind: 'proficiencyBonus' }, recharge: 'longRest' } },
};
