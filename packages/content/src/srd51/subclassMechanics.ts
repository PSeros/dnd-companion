import {
  add,
  advantage,
  byModifier,
  type CuratedMechanics,
  entry,
  fixed,
  immuneTo,
  immunity,
  onSheet,
  optionChoice,
  resistance,
  skillChoice,
  unarmored,
  uses,
} from '../features/featureMechanics';

/** Mechanik der Unterklassenmerkmale (SRD 5.1) */
export const SRD51_SUBCLASS_MECHANICS: CuratedMechanics = {
  'Champion|Weiterer Kampfstil': optionChoice('Kampfstil', fixed(1)),
  'Drakonische Blutlinie|Drakonische Widerstandskraft': {
    effects: [
      onSheet(add('hitPointMaximum', 1), { per: 'classLevel' }),
      onSheet(unarmored('Drakonische Widerstandskraft', { base: 13, abilities: ['dexterity'] }), { when: 'noArmor' }),
    ],
  },
  'Pfad des Berserkers|Geistloser Kampfrausch': {
    ...entry({ toggles: [{ changes: [immuneTo('charmed'), immuneTo('frightened')] }] }),
  },
  'Schule des Wissens|Zusätzliches Wissen': { ...skillChoice(null, 3) },
  'Domäne des Lebens|Jünger des Lebens': {
    effects: [onSheet({ kind: 'healingBonus', bonus: { base: 2, perSpellLevel: 1 } })],
  },
  'Domäne des Lebens|Höchste Heilung': { effects: [onSheet({ kind: 'maximumHealing' })] },
  'Domäne des Lebens|Göttliche Macht fokussieren: Leben erhalten': {
    ...entry({
      cost: { pool: 'cleric.channelDivinity', amount: 1 },
      actions: [
        {
          kind: 'heal',
          targets: { allies: 99, perSlotAbove: 0 },
          amount: 'entered',
          shared: { total: 0, perLevel: 5 },
          upToHalf: true,
        },
      ],
    }),
  },
  'Zirkel des Landes|Natürliche Erholung': { ...uses(1, 'longRest') },
  'Zirkel des Landes|Zauber des Zirkels': { ...optionChoice('Zauber des Zirkels', fixed(1)) },
  'Zirkel des Landes|Sicherer Schritt': {
    effects: [onSheet(advantage({ test: 'savingThrow', against: 'magicalPlants' }))],
  },
  'Zirkel des Landes|Schutz der Natur': { effects: [onSheet(immunity('poison')), onSheet(immuneTo('poisoned'))] },
  'Champion|Verbesserter kritischer Treffer': { effects: [onSheet({ kind: 'criticalRange', minimum: 19 })] },
  'Champion|Bemerkenswerter Athlet': {
    effects: [
      onSheet({ kind: 'halfProficiency', scope: { test: 'abilityCheck', ability: 'strength' }, rounding: 'down' }),
      onSheet({ kind: 'halfProficiency', scope: { test: 'abilityCheck', ability: 'dexterity' }, rounding: 'down' }),
      onSheet({ kind: 'halfProficiency', scope: { test: 'abilityCheck', ability: 'constitution' }, rounding: 'down' }),
    ],
  },
  'Champion|Überlegener kritischer Treffer': { effects: [onSheet({ kind: 'criticalRange', minimum: 18 })] },
  'Weg der Offenen Hand|Unversehrtheit des Körpers': {
    ...uses(1, 'longRest'),
    ...entry({
      actions: [
        { kind: 'heal', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'entered', roll: { perLevel: 3 } },
      ],
    }),
  },
  'Weg der Offenen Hand|Innere Ruhe': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null, endsOnRest: 'longRest' },
          changes: [],
        },
      ],
    }),
  },
  'Schwur der Hingabe|Schwurzauber': {
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Heiligtum', 'Schutz vor Gut und Böse'] },
          { minLevel: 5, names: ['Schwache Genesung', 'Zone der Wahrheit'] },
          { minLevel: 9, names: ['Leuchtfeuer der Hoffnung', 'Magie bannen'] },
          { minLevel: 13, names: ['Bewegungsfreiheit', 'Hüter des Glaubens'] },
          { minLevel: 17, names: ['Flammenschlag', 'Heiliges Gespräch'] },
        ],
      },
    }),
  },
  'Schwur der Hingabe|Göttliche Macht fokussieren': {
    ...entry({
      cost: { pool: 'paladin.channelDivinity', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 10 },
          changes: [],
          scaled: [
            { change: { kind: 'd20Bonus', scope: { test: 'attackRoll' }, amount: 0 }, value: byModifier('charisma') },
          ],
        },
      ],
    }),
  },
  'Schwur der Hingabe|Aura der Hingabe': { effects: [onSheet(immuneTo('charmed'))] },
  'Schwur der Hingabe|Heiliger Nimbus': {
    ...uses(1, 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 10 },
          changes: [advantage({ test: 'savingThrow', against: 'fiendsAndUndead' })],
        },
      ],
    }),
  },
  'Jäger|Defensive Taktiken': { ...optionChoice('Defensive Taktiken', fixed(1)) },
  'Drakonische Blutlinie|Elementare Affinität': {
    ...entry({
      cost: { pool: 'sorcerer.sorceryPoints', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null },
          changes: [],
          variants: [
            { name: 'Blitz', changes: [resistance('lightning')] },
            { name: 'Feuer', changes: [resistance('fire')] },
            { name: 'Gift', changes: [resistance('poison')] },
            { name: 'Kälte', changes: [resistance('cold')] },
            { name: 'Säure', changes: [resistance('acid')] },
          ],
        },
      ],
    }),
  },
  'Drakonische Blutlinie|Drachenflügel': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null },
          changes: [{ kind: 'movement', mode: 'fly', value: 'walking' }],
        },
      ],
    }),
  },
  'Drakonische Blutlinie|Drakonische Präsenz': {
    ...entry({
      cost: { pool: 'sorcerer.sorceryPoints', amount: 5 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: true, rounds: 10 },
          changes: [],
        },
      ],
    }),
  },
  'Der Unhold|Segen des Dunklen Meisters': {
    ...entry({
      actions: [
        {
          kind: 'temporaryHitPoints',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          amount: { perLevel: 1, ability: 'charisma' },
        },
      ],
    }),
  },
  'Der Unhold|Schicksal des Dunklen Meisters': { ...uses(1, 'shortRest') },
  'Der Unhold|Widerstandskraft des Unholds': {
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null },
          changes: [],
          variants: [
            { name: 'Säure', changes: [resistance('acid')] },
            { name: 'Wucht', changes: [resistance('bludgeoning')] },
            { name: 'Kälte', changes: [resistance('cold')] },
            { name: 'Feuer', changes: [resistance('fire')] },
            { name: 'Energie', changes: [resistance('force')] },
            { name: 'Blitz', changes: [resistance('lightning')] },
            { name: 'Nekrotisch', changes: [resistance('necrotic')] },
            { name: 'Stich', changes: [resistance('piercing')] },
            { name: 'Gift', changes: [resistance('poison')] },
            { name: 'Psychisch', changes: [resistance('psychic')] },
            { name: 'Gleißend', changes: [resistance('radiant')] },
            { name: 'Hieb', changes: [resistance('slashing')] },
            { name: 'Schall', changes: [resistance('thunder')] },
          ],
        },
      ],
    }),
  },
  'Der Unhold|Schlund des Wahnsinns': { ...uses(1, 'longRest') },
};
