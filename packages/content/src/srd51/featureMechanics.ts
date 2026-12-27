import {
  add,
  advantage,
  byModifier,
  bySteps,
  column,
  type CuratedMechanics,
  entry,
  expertiseChoice,
  fixed,
  immuneTo,
  immunity,
  onSheet,
  onWeapon,
  optionChoice,
  resistance,
  steps,
  swappableOptionChoice,
  unarmored,
  uses,
} from '../features/featureMechanics';
import { SRD51_INVOCATION_MECHANICS } from './invocationMechanics';
import { SRD51_ORIGIN_MECHANICS } from './originMechanics';
import { SRD51_SUBCLASS_MECHANICS } from './subclassMechanics';

/**
 * Mechanik der SRD-5.1-Merkmale, die sich nicht aus dem Text lesen lässt. Die Kampfstile bekommen ihre Wahl beim
 * Lesen (jede Klasse ihre Liste); hier steht, was die einzelnen Stile bewirken.
 */
export const SRD51_FEATURE_MECHANICS: CuratedMechanics = {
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
  'Barbar|Kampfrausch': {
    ...entry({
      cost: { pool: 'barbarian.rage', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 10 },
          changes: [
            advantage({ test: 'abilityCheck', ability: 'strength' }),
            advantage({ test: 'savingThrow', ability: 'strength' }),
            resistance('bludgeoning'),
            resistance('piercing'),
            resistance('slashing'),
          ],
          scaled: [
            {
              change: { kind: 'weaponBonus', attack: 0, damage: 0, when: 'strengthMeleeWeapon' },
              value: bySteps([1, 2], [9, 3], [16, 4]),
            },
          ],
        },
      ],
    }),
  },
  'Barbar|Rücksichtsloser Angriff': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 1 },
          changes: [advantage({ test: 'attackRoll', ability: 'strength' })],
        },
      ],
    }),
  },
  'Barbar|Gefahrengespür': {
    effects: [onSheet(advantage({ test: 'savingThrow', ability: 'dexterity', against: 'visibleEffects' }))],
  },
  'Barbar|Wilder Instinkt': { effects: [onSheet(advantage({ test: 'initiative' }))] },
  'Barbar|Meister der Wildnis': { effects: [onSheet(add('strength', 4)), onSheet(add('constitution', 4))] },
  'Barde|Bardische Inspiration': {
    ...entry({
      cost: { pool: 'bard.inspiration', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0 },
          duration: { concentration: false, rounds: 100 },
          changes: [],
          scaled: [
            {
              change: { kind: 'd20Dice', scope: {}, dice: '1W6' },
              value: bySteps([1, '1W6'], [5, '1W8'], [10, '1W10'], [15, '1W12']),
            },
          ],
        },
      ],
    }),
  },
  'Barde|Alleskönner': {
    effects: [onSheet({ kind: 'halfProficiency', scope: { test: 'abilityCheck' }, rounding: 'down' })],
  },
  'Barde|Bannlied': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 99, perSlotAbove: 0 },
          duration: { concentration: false, rounds: 1 },
          changes: [
            advantage({ test: 'savingThrow', against: 'charmed' }),
            advantage({ test: 'savingThrow', against: 'frightened' }),
          ],
        },
      ],
    }),
  },
  'Kleriker|Göttliche Intervention': { ...uses(1, 'longRest') },
  'Kämpfer|Durchschnaufen': {
    ...entry({
      cost: { pool: 'fighter.secondWind', amount: 1 },
      actions: [
        {
          kind: 'heal',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          amount: 'entered',
          roll: { dice: '1W10', perLevel: 1 },
        },
      ],
    }),
  },
  'Mönch|Ungerüstete Bewegung': {
    effects: [
      onSheet(add('speed', 0), {
        when: 'noArmorNoShield',
        scale: bySteps([2, 3], [6, 4.5], [10, 6], [14, 7.5], [18, 9]),
      }),
    ],
  },
  'Mönch|Ruhiger Geist': {
    ...entry({
      actions: [
        {
          kind: 'removeConditions',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          conditions: ['charmed', 'frightened'],
          pick: 'one',
        },
      ],
    }),
  },
  'Mönch|Reinheit des Körpers': { effects: [onSheet(immunity('poison')), onSheet(immuneTo('poisoned'))] },
  'Mönch|Diamantseele': {
    ...entry({
      grants: { savingThrows: ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'] },
    }),
  },
  'Mönch|Geist über Körper': {
    ...entry({
      cost: { pool: 'monk.ki', amount: 4 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 10 },
          changes: [
            resistance('acid'),
            resistance('bludgeoning'),
            resistance('cold'),
            resistance('fire'),
            resistance('lightning'),
            resistance('necrotic'),
            resistance('piercing'),
            resistance('poison'),
            resistance('psychic'),
            resistance('radiant'),
            resistance('slashing'),
            resistance('thunder'),
          ],
          condition: 'invisible',
        },
      ],
    }),
  },
  'Paladin|Handauflegen': {
    ...entry({
      cost: { pool: 'paladin.layOnHands', amount: 'entered' },
      actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
    }),
  },
  'Paladin|Aura des Schutzes': {
    effects: [
      onSheet({ kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 0 }, { scale: byModifier('charisma') }),
    ],
  },
  'Paladin|Aura der Tapferkeit': { effects: [onSheet(immuneTo('frightened'))] },
  'Paladin|Verbessertes Göttliches Niederstrecken': {
    effects: [onSheet({ kind: 'weaponDamageDice', dice: '1W8', damageType: 'radiant', when: 'meleeWeapon' })],
  },
  'Paladin|Reinigende Berührung': { ...uses('charisma', 'longRest') },
  'Waldläufer|Sicherer Schritt': { effects: [onSheet(advantage({ test: 'savingThrow', against: 'magicalPlants' }))] },
  'Schurke|Verlässliches Talent': {
    effects: [onSheet({ kind: 'minimumRoll', scope: { test: 'abilityCheck' }, value: 10, proficientOnly: true })],
  },
  'Schurke|Entschlüpfender Geist': { ...entry({ grants: { savingThrows: ['wisdom'] } }) },
  'Segen des Pakts|Pakt der Kette': {
    ...entry({ grants: { spells: [{ name: 'Vertrauten finden', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Hexenmeister|Mystischer Meister': { ...uses(1, 'longRest') },
  ...SRD51_ORIGIN_MECHANICS,
  ...SRD51_INVOCATION_MECHANICS,
  ...SRD51_SUBCLASS_MECHANICS,
};
