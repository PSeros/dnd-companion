import {
  FIGHTING_STYLE_FEAT,
  add,
  advantage,
  byModifier,
  type CuratedMechanics,
  entry,
  fixed,
  immuneTo,
  onSheet,
  optionChoice,
  resistance,
  skillChoice,
  swappableOptionChoice,
  unarmored,
  uses,
} from '../features/featureMechanics';

/** Mechanik der Unterklassenmerkmale (SRD 5.2.1) */
export const SRD521_SUBCLASS_MECHANICS: CuratedMechanics = {
  'Champion|Weiterer Kampfstil': FIGHTING_STYLE_FEAT,
  'Drakonische Zauberei|Drakonische Widerstandskraft': {
    effects: [
      onSheet(add('hitPointMaximum', 1), { per: 'classLevel' }),
      onSheet(unarmored('Drakonische Widerstandskraft', { base: 10, abilities: ['dexterity', 'charisma'] }), {
        when: 'noArmor',
      }),
    ],
  },
  'Pfad des Berserkers|Geistloser Kampfrausch': {
    ...entry({ toggles: [{ changes: [immuneTo('charmed'), immuneTo('frightened')] }] }),
  },
  'Pfad des Berserkers|Einschüchternde Präsenz': { ...uses(1, 'longRest') },
  'Schule des Wissens|Zusätzliches Wissen': { ...skillChoice(null, 3) },
  'Domäne des Lebens|Domänenzauber des Lebens': {
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Beistand', 'Schwache Genesung', 'Segnen', 'Wunden heilen'] },
          { minLevel: 5, names: ['Massen-Heilendes Wort', 'Wiederbeleben'] },
          { minLevel: 7, names: ['Aura des Lebens', 'Todesschutz'] },
          { minLevel: 9, names: ['Massen-Wunden heilen', 'Vollständige Genesung'] },
        ],
      },
    }),
  },
  'Domäne des Lebens|Jünger des Lebens': {
    effects: [onSheet({ kind: 'healingBonus', bonus: { base: 2, perSpellLevel: 1, slotOnly: true } })],
  },
  'Domäne des Lebens|Höchste Heilung': { effects: [onSheet({ kind: 'maximumHealing' })] },
  'Domäne des Lebens|Leben erhalten': {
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
  'Zirkel des Landes|Zirkelzauber des Landes': { ...swappableOptionChoice('Zirkelzauber des Landes', fixed(1)) },
  'Zirkel des Landes|Beistand des Landes': {
    ...entry({
      cost: { pool: 'druid.wildShape', amount: 1 },
      actions: [
        {
          kind: 'heal',
          targets: { allies: 1, perSlotAbove: 0 },
          amount: 'entered',
          roll: {
            diceByLevel: [
              [1, '2W6'],
              [10, '3W6'],
              [14, '4W6'],
            ],
          },
        },
      ],
    }),
  },
  'Zirkel des Landes|Natürliche Erholung': { ...uses(1, 'longRest') },
  'Zirkel des Landes|Schutz der Natur': { effects: [onSheet(immuneTo('poisoned'))] },
  'Zirkel des Landes|Heiligtum der Natur': {
    ...entry({
      cost: { pool: 'druid.wildShape', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 99, perSlotAbove: 0 },
          duration: { concentration: false, rounds: 10 },
          changes: [],
        },
      ],
    }),
  },
  'Champion|Bemerkenswerter Athlet': {
    effects: [
      onSheet(advantage({ test: 'initiative' })),
      onSheet(advantage({ test: 'abilityCheck', ability: 'strength', skill: 'athletics' })),
    ],
  },
  'Champion|Verbesserter kritischer Treffer': { effects: [onSheet({ kind: 'criticalRange', minimum: 19 })] },
  'Champion|Überlegener kritischer Treffer': { effects: [onSheet({ kind: 'criticalRange', minimum: 18 })] },
  'Krieger der Offenen Hand|Unversehrtheit des Körpers': {
    ...uses('wisdom', 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'heal',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          amount: 'entered',
          roll: {
            diceByLevel: [
              [1, '1W6'],
              [5, '1W8'],
              [11, '1W10'],
              [17, '1W12'],
            ],
            ability: 'wisdom',
          },
        },
      ],
    }),
  },
  'Schwur der Hingabe|Heilige Waffe': {
    ...entry({
      cost: { pool: 'paladin.channelDivinity', amount: 1 },
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 100 },
          changes: [],
          scaled: [
            { change: { kind: 'd20Bonus', scope: { test: 'attackRoll' }, amount: 0 }, value: byModifier('charisma') },
          ],
        },
      ],
    }),
  },
  'Schwur der Hingabe|Schwurzauber der Hingabe': {
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Schild des Glaubens', 'Schutz vor Gut und Böse'] },
          { minLevel: 5, names: ['Beistand', 'Zone der Wahrheit'] },
          { minLevel: 9, names: ['Leuchtfeuer der Hoffnung', 'Magie bannen'] },
          { minLevel: 13, names: ['Bewegungsfreiheit', 'Hüter des Glaubens'] },
          { minLevel: 17, names: ['Flammenschlag', 'Heiliges Gespräch'] },
        ],
      },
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
          duration: { concentration: false, rounds: 100 },
          changes: [advantage({ test: 'savingThrow', against: 'fiendsAndUndead' })],
        },
      ],
    }),
  },
  'Dieb|Kletteraffe': { effects: [onSheet({ kind: 'movement', mode: 'climb', value: 'walking' })] },
  'Drakonische Zauberei|Drakonische Zauber': {
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Befehl', 'Chromatische Kugel', 'Drachenodem', 'Gestalt verändern'] },
          { minLevel: 5, names: ['Flug', 'Furcht'] },
          { minLevel: 7, names: ['Arkanes Auge', 'Monster bezaubern'] },
          { minLevel: 9, names: ['Drachen herbeirufen', 'Sagenkunde'] },
        ],
      },
    }),
  },
  'Drakonische Zauberei|Elementare Affinität': { ...optionChoice('Elementare Affinität', fixed(1)) },
  'Drakonische Zauberei|Drachenflügel': {
    ...uses(1, 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null },
          changes: [{ kind: 'movement', mode: 'fly', value: 18 }],
        },
      ],
    }),
  },
  'Drakonische Zauberei|Drachengefährte': {
    ...entry({ grants: { spells: [{ name: 'Drachen herbeirufen', uses: 1, recharge: 'longRest' }] } }),
  },
  'Unhold-Schutzherr|Segen des Dunklen Meisters': {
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
  'Unhold-Schutzherr|Unhold-Zauber': {
    ...entry({
      grants: {
        preparedSpells: [
          { minLevel: 3, names: ['Befehl', 'Brennende Hände', 'Einflüsterung', 'Sengender Strahl'] },
          { minLevel: 5, names: ['Feuerball', 'Stinkende Wolke'] },
          { minLevel: 7, names: ['Feuerschild', 'Feuerwand'] },
          { minLevel: 9, names: ['Geas', 'Insektenplage'] },
        ],
      },
    }),
  },
  'Unhold-Schutzherr|Schicksal des Dunklen Meisters': { ...uses('charisma', 'longRest') },
  'Unhold-Schutzherr|Widerstandskraft des Unholds': {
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
  'Unhold-Schutzherr|Schlund des Wahnsinns': { ...uses(1, 'longRest') },
};
