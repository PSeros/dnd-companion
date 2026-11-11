import {
  add,
  advantage,
  type CuratedMechanics,
  entry,
  fixed,
  onSheet,
  optionChoice,
  resistance,
  sense,
  skillChoice,
  uses,
} from '../features/featureMechanics';

/** Mechanik der Volksmerkmale, Talente und Hintergrundmerkmale (SRD 5.1) */
export const SRD51_ORIGIN_MECHANICS: CuratedMechanics = {
  'Hügelzwerg|Zwergische Zähigkeit': { effects: [onSheet(add('hitPointMaximum', 1), { per: 'characterLevel' })] },
  'Drachenblütiger|Odemwaffe': { uses: { count: { kind: 'fixed', count: 1 }, recharge: 'shortRest' } },
  'Elf|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Elf|Scharfe Sinne': { ...entry({ grants: { skills: ['perception'] } }) },
  'Elf|Feenblut': { effects: [onSheet(advantage({ test: 'savingThrow', against: 'charmed' }))] },
  'Halbling|Tapferkeit': { effects: [onSheet(advantage({ test: 'savingThrow', against: 'frightened' }))] },
  'Zwerg|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Zwerg|Zwergische Unverwüstlichkeit': {
    effects: [onSheet(advantage({ test: 'savingThrow', against: 'poison' })), onSheet(resistance('poison'))],
  },
  'Drachenblütiger|Drakonische Abstammung': { ...optionChoice('Drakonische Abstammung', fixed(1)) },
  'Gnom|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Gnom|Gnomische Gerissenheit': {
    effects: [
      onSheet(advantage({ test: 'savingThrow', ability: 'intelligence', against: 'magic' })),
      onSheet(advantage({ test: 'savingThrow', ability: 'wisdom', against: 'magic' })),
      onSheet(advantage({ test: 'savingThrow', ability: 'charisma', against: 'magic' })),
    ],
  },
  'Halbelf|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Halbelf|Feenblut': { effects: [onSheet(advantage({ test: 'savingThrow', against: 'charmed' }))] },
  'Halbelf|Vielseitigkeit': { ...skillChoice(null, 2) },
  'Halbork|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Halbork|Bedrohlich': { ...entry({ grants: { skills: ['intimidation'] } }) },
  'Halbork|Unermüdliches Durchhaltevermögen': { ...uses(1, 'longRest') },
  'Tiefling|Dunkelsicht': { effects: [onSheet(sense('darkvision', 18))] },
  'Tiefling|Höllische Resistenz': { effects: [onSheet(resistance('fire'))] },
  'Tiefling|Infernalisches Erbe': {
    ...entry({
      grants: {
        spells: [
          { name: 'Thaumaturgie', uses: 'atWill', recharge: 'longRest' },
          { name: 'Höllischer Tadel', uses: 1, recharge: 'longRest', minLevel: 3 },
          { name: 'Dunkelheit', uses: 1, recharge: 'longRest', minLevel: 5 },
        ],
      },
    }),
  },
};
