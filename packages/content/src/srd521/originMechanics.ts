import { ABILITIES } from '@dnd/domain';
import {
  add,
  advantage,
  type CuratedMechanics,
  entry,
  featChoice,
  fixed,
  onSheet,
  onWeapon,
  optionChoice,
  resistance,
  sense,
  skillChoice,
  spellsChoice,
  uses,
} from '../features/featureMechanics';

/** Epische Gaben heben ein Attribut nach Wahl um 1 (bis 30) */
const ANY_ABILITY = { abilityIncrease: ABILITIES };

/** Mechanik der Volksmerkmale, Talente und Hintergrundmerkmale (SRD 5.2.1) */
export const SRD521_ORIGIN_MECHANICS: CuratedMechanics = {
  '|Bogenschießen': { effects: [onWeapon('rangedWeapon', { attack: 2 })] },
  '|Verteidigung': { effects: [onSheet(add('armorClass', 1), { when: 'wearingArmor' })] },
  '|Wachsam': {
    effects: [onSheet({ kind: 'd20Bonus', scope: { test: 'initiative' }, amount: 1 }, { per: 'proficiencyBonus' })],
  },
  'Zwerg|Zwergische Zähigkeit': { effects: [onSheet(add('hitPointMaximum', 1), { per: 'characterLevel' })] },
  'Drachenblütiger|Odemwaffe': { uses: { count: { kind: 'proficiencyBonus' }, recharge: 'longRest' } },
  'Drachenblütiger|Drakonische Abstammung': { ...optionChoice('Drakonische Abstammung', fixed(1)) },
  'Drachenblütiger|Drakonischer Flug': {
    ...uses(1, 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 100 },
          changes: [{ kind: 'movement', mode: 'fly', value: 'walking' }],
        },
      ],
    }),
  },
  'Drachenblütiger|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Elf|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Elf|Elfische Abstammung': { ...optionChoice('Elfische Abstammung', fixed(1)) },
  'Elf|Feenblut': { effects: [onSheet(advantage({ test: 'savingThrow', against: 'charmed' }))] },
  'Elf|Scharfe Sinne': { ...skillChoice(['insight', 'survival', 'perception'], 1) },
  'Gnom|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Gnom|Gnomische Abstammung': { ...optionChoice('Gnomische Abstammung', fixed(1)) },
  'Gnom|Felsengnom': {
    origin: 'Gnomische Abstammung',
    ...entry({
      grants: {
        spells: [
          { name: 'Ausbessern', uses: 'atWill', recharge: 'longRest' },
          { name: 'Taschenspielerei', uses: 'atWill', recharge: 'longRest' },
        ],
      },
    }),
  },
  'Gnom|Waldgnom': {
    origin: 'Gnomische Abstammung',
    ...entry({
      grants: {
        spells: [
          { name: 'Einfache Illusion', uses: 'atWill', recharge: 'longRest' },
          { name: 'Mit Tieren sprechen', uses: 'proficiencyBonus', recharge: 'longRest' },
        ],
      },
    }),
  },
  'Gnom|Gnomische Gerissenheit': {
    effects: [
      onSheet(advantage({ test: 'savingThrow', ability: 'charisma' })),
      onSheet(advantage({ test: 'savingThrow', ability: 'intelligence' })),
      onSheet(advantage({ test: 'savingThrow', ability: 'wisdom' })),
    ],
  },
  'Goliath|Große Gestalt': {
    ...uses(1, 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 100 },
          changes: [advantage({ test: 'abilityCheck', ability: 'strength' }), add('speed', 3)],
        },
      ],
    }),
  },
  'Goliath|Kräftiger Körperbau': { effects: [onSheet(advantage({ test: 'abilityCheck', against: 'grappled' }))] },
  'Goliath|Riesische Abstammung': {
    ...optionChoice('Riesische Abstammung', fixed(1)),
    ...uses('proficiencyBonus', 'longRest'),
  },
  'Goliath|Eiseskälte (Frostriese)': { origin: 'Riesische Abstammung' },
  'Goliath|Felsenfestigkeit (Steinriese)': { origin: 'Riesische Abstammung' },
  'Goliath|Feuersbrunst (Feuerriese)': { origin: 'Riesische Abstammung' },
  'Goliath|Hügelsturz (Hügelriese)': { origin: 'Riesische Abstammung' },
  'Goliath|Sturmdonner (Sturmriese)': { origin: 'Riesische Abstammung' },
  'Goliath|Wolkensprung (Wolkenriese)': { origin: 'Riesische Abstammung' },
  'Halbling|Tapferkeit': { effects: [onSheet(advantage({ test: 'savingThrow', against: 'frightened' }))] },
  'Mensch|Geschickt': { ...skillChoice(null, 1) },
  'Mensch|Vielseitig': { ...featChoice('origin') },
  'Ork|Adrenalinrausch': {
    ...uses('proficiencyBonus', 'shortRest'),
    ...entry({
      actions: [{ kind: 'temporaryHitPoints', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'entered' }],
    }),
  },
  'Ork|Dunkelsicht': { effects: [onSheet(sense('darkvision', 36))] },
  'Ork|Durchhaltevermögen': { ...uses(1, 'longRest') },
  'Tiefling|Außerweltliche Präsenz': {
    ...entry({ grants: { spells: [{ name: 'Thaumaturgie', uses: 'atWill', recharge: 'longRest' }] } }),
  },
  'Tiefling|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Tiefling|Unholdisches Erbe': { ...optionChoice('Unholdisches Erbe', fixed(1)) },
  'Zwerg|Dunkelsicht': { effects: [onSheet(sense('darkvision', 36))] },
  'Zwerg|Steingespür': {
    ...uses('proficiencyBonus', 'longRest'),
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 100 },
          changes: [sense('tremorsense', 18)],
        },
      ],
    }),
  },
  'Zwerg|Zwergische Unverwüstlichkeit': {
    effects: [onSheet(resistance('poison')), onSheet(advantage({ test: 'savingThrow', against: 'poisoned' }))],
  },
  '|Begabt': { ...skillChoice(null, 3) },
  '|Eingeweihter der Magie': {
    ...spellsChoice({
      lists: ['cleric', 'druid', 'wizard'],
      abilities: ['intelligence', 'wisdom', 'charisma'],
      cantrips: 2,
      spells: 1,
    }),
  },
  '|Ringer': { abilityIncrease: ['strength', 'dexterity'] },
  '|Gabe des Dimensionsreisens': ANY_ABILITY,
  '|Gabe der Kampffertigkeit': ANY_ABILITY,
  '|Gabe des Schicksals': ANY_ABILITY,
  '|Gabe des Unwiderstehlichen Angriffs': { abilityIncrease: ['strength', 'dexterity'] },
  '|Gabe der Zaubererinnerung': { abilityIncrease: ['intelligence', 'wisdom', 'charisma'] },
  '|Gabe des Nachtgeists': {
    ...ANY_ABILITY,
    ...entry({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: null },
          changes: [],
          condition: 'invisible',
        },
      ],
    }),
  },
  '|Gabe des Wahren Blicks': { ...ANY_ABILITY, effects: [onSheet(sense('truesight', 18))] },
};
