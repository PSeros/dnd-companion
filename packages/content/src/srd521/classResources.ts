import type { CharacterClass, ClassResource, Recharge } from '@dnd/domain';

const ALL_LEVELS = { from: 1, to: 20 };
const SHORT_REST: readonly Recharge[] = [{ on: 'shortRest', amount: 'all' }];
const LONG_REST: readonly Recharge[] = [{ on: 'longRest', amount: 'all' }];
/** 2024 häufig: eine Anwendung nach einer kurzen Rast, alle nach einer langen */
const ONE_ON_SHORT_REST: readonly Recharge[] = [
  { on: 'shortRest', amount: 1 },
  { on: 'longRest', amount: 'all' },
];
const CHARISMA_MODIFIER = { kind: 'abilityModifier', ability: 'charisma', bonus: 0, minimum: 1 } as const;

/**
 * Klassenmerkmale des SRD 5.2.1 mit begrenzten Anwendungen – kuratiert aus den Merkmalstexten, die Anzahlen kommen
 * soweit möglich aus der Klassentabelle.
 */
export const SRD521_CLASS_RESOURCES: Readonly<Record<CharacterClass, readonly ClassResource[]>> = {
  barbarian: [
    {
      id: 'barbarian.rage',
      name: 'Kampfrausch',
      levels: ALL_LEVELS,
      uses: { kind: 'column', column: 'Kampfrausch-Anzahl' },
      recharges: ONE_ON_SHORT_REST,
    },
  ],
  bard: [
    {
      id: 'bard.inspiration',
      name: 'Bardische Inspiration',
      levels: { from: 1, to: 4 },
      uses: CHARISMA_MODIFIER,
      recharges: LONG_REST,
    },
    // Quelle der Inspiration: ab Stufe 5 schon nach einer kurzen Rast
    {
      id: 'bard.inspiration',
      name: 'Bardische Inspiration',
      levels: { from: 5, to: 20 },
      uses: CHARISMA_MODIFIER,
      recharges: SHORT_REST,
    },
  ],
  cleric: [
    {
      id: 'cleric.channelDivinity',
      name: 'Göttliche Macht fokussieren',
      levels: { from: 2, to: 20 },
      uses: { kind: 'column', column: 'Göttliche Macht fokussieren' },
      recharges: ONE_ON_SHORT_REST,
    },
    {
      id: 'cleric.divineIntervention',
      name: 'Göttliche Intervention',
      levels: { from: 10, to: 20 },
      uses: { kind: 'steps', steps: [[10, 1]] },
      recharges: LONG_REST,
    },
  ],
  druid: [
    {
      id: 'druid.wildShape',
      name: 'Tiergestalt',
      levels: { from: 2, to: 20 },
      uses: { kind: 'column', column: 'Tiergestalt' },
      recharges: ONE_ON_SHORT_REST,
    },
  ],
  fighter: [
    {
      id: 'fighter.secondWind',
      name: 'Durchschnaufen',
      levels: ALL_LEVELS,
      uses: { kind: 'column', column: 'Durchschnaufen' },
      recharges: ONE_ON_SHORT_REST,
    },
    {
      id: 'fighter.actionSurge',
      name: 'Tatendrang',
      levels: { from: 2, to: 20 },
      uses: {
        kind: 'steps',
        steps: [
          [2, 1],
          [17, 2],
        ],
      },
      recharges: SHORT_REST,
    },
    {
      id: 'fighter.indomitable',
      name: 'Unbeugsamkeit',
      levels: { from: 9, to: 20 },
      uses: {
        kind: 'steps',
        steps: [
          [9, 1],
          [13, 2],
          [17, 3],
        ],
      },
      recharges: LONG_REST,
    },
  ],
  monk: [
    {
      id: 'monk.focus',
      name: 'Fokuspunkte',
      levels: { from: 2, to: 20 },
      uses: { kind: 'column', column: 'Fokuspunkte' },
      recharges: SHORT_REST,
    },
  ],
  paladin: [
    {
      id: 'paladin.layOnHands',
      name: 'Handauflegen',
      levels: ALL_LEVELS,
      uses: { kind: 'perLevel', factor: 5 },
      recharges: LONG_REST,
    },
    {
      id: 'paladin.channelDivinity',
      name: 'Göttliche Macht fokussieren',
      levels: { from: 3, to: 20 },
      uses: { kind: 'column', column: 'Göttliche Macht fokussieren' },
      recharges: ONE_ON_SHORT_REST,
    },
  ],
  // Erzfeind: so oft „Mal des Jägers“ ohne Zauberplatz
  ranger: [
    {
      id: 'ranger.favoredEnemy',
      name: 'Erzfeind',
      levels: ALL_LEVELS,
      uses: { kind: 'column', column: 'Erzfeind' },
      recharges: LONG_REST,
    },
  ],
  rogue: [
    {
      id: 'rogue.strokeOfLuck',
      name: 'Glückstreffer',
      levels: { from: 20, to: 20 },
      uses: { kind: 'steps', steps: [[20, 1]] },
      recharges: SHORT_REST,
    },
  ],
  sorcerer: [
    {
      id: 'sorcerer.innateSorcery',
      name: 'Intuitive Zauberei',
      levels: ALL_LEVELS,
      uses: { kind: 'steps', steps: [[1, 2]] },
      recharges: LONG_REST,
    },
    {
      id: 'sorcerer.sorceryPoints',
      name: 'Zaubereipunkte',
      levels: { from: 2, to: 20 },
      uses: { kind: 'column', column: 'Zaubereipunkte' },
      recharges: LONG_REST,
    },
  ],
  warlock: [
    {
      id: 'warlock.magicalCunning',
      name: 'Magische Raffinesse',
      levels: { from: 2, to: 20 },
      uses: { kind: 'steps', steps: [[2, 1]] },
      recharges: LONG_REST,
    },
  ],
  wizard: [
    {
      id: 'wizard.arcaneRecovery',
      name: 'Arkane Erholung',
      levels: ALL_LEVELS,
      uses: { kind: 'steps', steps: [[1, 1]] },
      recharges: LONG_REST,
    },
  ],
};
