import type { CharacterClass, ClassResource, Recharge } from '@dnd/domain';

const ALL_LEVELS = { from: 1, to: 20 };
const SHORT_REST: readonly Recharge[] = [{ on: 'shortRest', amount: 'all' }];
const LONG_REST: readonly Recharge[] = [{ on: 'longRest', amount: 'all' }];
const CHARISMA_MODIFIER = { kind: 'abilityModifier', ability: 'charisma', bonus: 0, minimum: 1 } as const;

/**
 * Klassenmerkmale des SRD 5.1 mit begrenzten Anwendungen – kuratiert aus den Merkmalstexten, die Anzahlen kommen
 * soweit möglich aus der Klassentabelle.
 */
export const SRD51_CLASS_RESOURCES: Readonly<Record<CharacterClass, readonly ClassResource[]>> = {
  barbarian: [
    {
      id: 'barbarian.rage',
      name: 'Kampfrausch',
      levels: ALL_LEVELS,
      uses: { kind: 'column', column: 'Kampfrausch-Anzahl' },
      recharges: LONG_REST,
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
      uses: {
        kind: 'steps',
        steps: [
          [2, 1],
          [6, 2],
          [18, 3],
        ],
      },
      recharges: SHORT_REST,
    },
  ],
  // Erzdruide: ab Stufe 20 unbegrenzt
  druid: [
    {
      id: 'druid.wildShape',
      name: 'Tiergestalt',
      levels: { from: 2, to: 19 },
      uses: { kind: 'steps', steps: [[2, 2]] },
      recharges: SHORT_REST,
    },
  ],
  fighter: [
    {
      id: 'fighter.secondWind',
      name: 'Durchschnaufen',
      levels: ALL_LEVELS,
      uses: { kind: 'steps', steps: [[1, 1]] },
      recharges: SHORT_REST,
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
      id: 'monk.ki',
      name: 'Ki-Punkte',
      levels: { from: 2, to: 20 },
      uses: { kind: 'column', column: 'Ki-Punkte' },
      recharges: SHORT_REST,
    },
  ],
  paladin: [
    {
      id: 'paladin.divineSense',
      name: 'Göttliches Gespür',
      levels: ALL_LEVELS,
      uses: { ...CHARISMA_MODIFIER, bonus: 1 },
      recharges: LONG_REST,
    },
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
      uses: { kind: 'steps', steps: [[3, 1]] },
      recharges: SHORT_REST,
    },
  ],
  ranger: [],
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
      id: 'sorcerer.sorceryPoints',
      name: 'Zaubereipunkte',
      levels: { from: 2, to: 20 },
      uses: { kind: 'column', column: 'Zaubereipunkte' },
      recharges: LONG_REST,
    },
  ],
  warlock: [],
  // Einmal am Tag nach einer kurzen Rast – zurück kommt die Anwendung erst mit der langen.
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
