import {
  FIGHTING_STYLE_FEAT,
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
  onSheet,
  optionChoice,
  resistance,
  sense,
  skillChoice,
  steps,
  swappableOptionChoice,
  unarmored,
  uses,
} from '../features/featureMechanics';
import { SRD521_INVOCATION_MECHANICS } from './invocationMechanics';
import { SRD521_ORIGIN_MECHANICS } from './originMechanics';
import { SRD521_SUBCLASS_MECHANICS } from './subclassMechanics';

/** Mechanik der SRD-5.2.1-Merkmale und -Talente, die sich nicht aus dem Text lesen lässt */
export const SRD521_FEATURE_MECHANICS: CuratedMechanics = {
  'Kämpfer|Kampfstil': FIGHTING_STYLE_FEAT,
  'Paladin|Kampfstil': FIGHTING_STYLE_FEAT,
  'Waldläufer|Kampfstil': FIGHTING_STYLE_FEAT,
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
  'Barbar|Kampfrausch': {
    ...entry({
      cost: { pool: 'barbarian.rage', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 100 },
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
  'Barbar|Gefahrengespür': { effects: [onSheet(advantage({ test: 'savingThrow', ability: 'dexterity' }))] },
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
  'Barbar|Urwissen': {
    ...skillChoice(['animalHandling', 'athletics', 'intimidation', 'nature', 'perception', 'survival'], 1),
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
          duration: { concentration: false, rounds: null },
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
  'Barde|Worte der Schöpfung': {
    ...entry({
      grants: { preparedSpells: [{ minLevel: 20, names: ['Wort der Macht: Heilung', 'Wort der Macht: Tod'] }] },
    }),
  },
  'Kleriker|Göttliche Ordnung': { ...optionChoice('Göttliche Ordnung', fixed(1)) },
  'Kleriker|Göttliche Macht fokussieren': {
    ...entry({
      cost: { pool: 'cleric.channelDivinity', amount: 1 },
      actions: [
        {
          kind: 'heal',
          targets: { allies: 1, perSlotAbove: 0 },
          amount: 'entered',
          roll: {
            diceByLevel: [
              [1, '1W8'],
              [7, '2W8'],
              [13, '3W8'],
              [18, '4W8'],
            ],
            ability: 'wisdom',
          },
        },
      ],
    }),
  },
  'Druide|Druidisch': { ...entry({ grants: { preparedSpells: [{ minLevel: 1, names: ['Mit Tieren sprechen'] }] } }) },
  'Druide|Urtümliche Ordnung': { ...optionChoice('Urtümliche Ordnung', fixed(1)) },
  'Druide|Wilder Gefährte': {
    ...entry({
      grants: { spells: [{ name: 'Vertrauten finden', uses: { resource: 'druid.wildShape' }, recharge: 'longRest' }] },
    }),
  },
  'Druide|Wilde Wiederkehr': { ...uses(1, 'longRest') },
  'Druide|Elementare Wut': { ...optionChoice('Elementare Wut', fixed(1)) },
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
  'Mönch|Unglaublicher Stoffwechsel': { ...uses(1, 'longRest') },
  'Mönch|Selbstwiederherstellung': {
    ...entry({
      actions: [
        {
          kind: 'removeConditions',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          conditions: ['charmed', 'frightened', 'poisoned'],
          pick: 'one',
        },
      ],
    }),
  },
  'Mönch|Der disziplinierte Überlebende': {
    ...entry({
      grants: { savingThrows: ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'] },
    }),
  },
  'Mönch|Überlegene Verteidigung': {
    ...entry({
      cost: { pool: 'monk.focus', amount: 3 },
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
        },
      ],
    }),
  },
  'Mönch|Körper und Geist': { effects: [onSheet(add('dexterity', 4)), onSheet(add('wisdom', 4))] },
  'Paladin|Handauflegen': {
    ...entry({
      cost: { pool: 'paladin.layOnHands', amount: 'entered' },
      actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
    }),
  },
  'Paladin|Paladin-Niederstrecken': {
    ...entry({
      grants: {
        spells: [{ name: 'Göttliches Niederstrecken', uses: 1, recharge: 'longRest' }],
        preparedSpells: [{ minLevel: 2, names: ['Göttliches Niederstrecken'] }],
      },
    }),
  },
  'Paladin|Treues Reittier': {
    ...entry({
      grants: {
        spells: [{ name: 'Reittier finden', uses: 1, recharge: 'longRest' }],
        preparedSpells: [{ minLevel: 5, names: ['Reittier finden'] }],
      },
    }),
  },
  'Paladin|Aura des Schutzes': {
    effects: [
      onSheet({ kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 0 }, { scale: byModifier('charisma') }),
    ],
  },
  'Paladin|Aura der Tapferkeit': { effects: [onSheet(immuneTo('frightened'))] },
  'Paladin|Gleißende Schläge': {
    effects: [onSheet({ kind: 'weaponDamageDice', dice: '1W8', damageType: 'radiant', when: 'meleeWeapon' })],
  },
  'Paladin|Erquickende Berührung': {
    ...entry({
      cost: { pool: 'paladin.layOnHands', amount: 5 },
      actions: [
        {
          kind: 'removeConditions',
          targets: { allies: 1, perSlotAbove: 0 },
          conditions: ['stunned', 'charmed', 'blinded', 'paralyzed', 'deafened', 'frightened'],
          pick: 'one',
        },
      ],
    }),
  },
  'Waldläufer|Erzfeind': {
    ...entry({
      grants: {
        spells: [{ name: 'Zeichen des Jägers', uses: { resource: 'ranger.favoredEnemy' }, recharge: 'longRest' }],
        preparedSpells: [{ minLevel: 1, names: ['Zeichen des Jägers'] }],
      },
    }),
  },
  'Waldläufer|Geschickte Erkundung': { ...expertiseChoice(fixed(1)) },
  'Waldläufer|Vagabund': {
    effects: [
      onSheet(add('speed', 3), { when: 'noHeavyArmor' }),
      onSheet({ kind: 'movement', mode: 'climb', value: 'walking' }, { when: 'noHeavyArmor' }),
      onSheet({ kind: 'movement', mode: 'swim', value: 'walking' }, { when: 'noHeavyArmor' }),
    ],
  },
  'Waldläufer|Unermüdlichkeit': {
    ...uses('wisdom', 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'temporaryHitPoints',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          amount: 'entered',
          roll: { dice: '1W8', ability: 'wisdom' },
        },
      ],
    }),
  },
  'Waldläufer|Naturschleier': {
    ...uses('wisdom', 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 1 },
          changes: [],
          condition: 'invisible',
        },
      ],
    }),
  },
  'Waldläufer|Wildes Gespür': { effects: [onSheet(sense('blindsight', 9))] },
  'Schurke|Zielsicher': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 1 },
          changes: [advantage({ test: 'attackRoll' }), { kind: 'stat', stat: 'speed', operation: 'set', value: 0 }],
        },
      ],
    }),
  },
  'Schurke|Verlässliches Talent': {
    effects: [onSheet({ kind: 'minimumRoll', scope: { test: 'abilityCheck' }, value: 10, proficientOnly: true })],
  },
  'Schurke|Entschlüpfender Geist': { ...entry({ grants: { savingThrows: ['wisdom', 'charisma'] } }) },
  'Zauberer|Intuitive Zauberei': {
    ...entry({
      cost: { pool: 'sorcerer.innateSorcery', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 10 },
          changes: [add('spellSaveDc', 1)],
        },
      ],
    }),
  },
  'Zauberer|Zaubereiauffrischung': { ...uses(1, 'longRest') },
  'Hexenmeister|Schutzherrn kontaktieren': {
    ...entry({
      grants: {
        spells: [{ name: 'Kontakt zu anderen Ebenen', uses: 1, recharge: 'longRest' }],
        preparedSpells: [{ minLevel: 9, names: ['Kontakt zu anderen Ebenen'] }],
      },
    }),
  },
  'Magier|Gelehrter': { ...expertiseChoice(fixed(1)) },
  ...SRD521_ORIGIN_MECHANICS,
  ...SRD521_INVOCATION_MECHANICS,
  ...SRD521_SUBCLASS_MECHANICS,
};
