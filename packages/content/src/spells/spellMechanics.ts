import { type EntryMechanics, NO_ENTRY_MECHANICS } from '@dnd/domain';

/** Was die App an einem Zauber rechnet, nach Zaubername; alles andere bleibt Text. */
export type CuratedSpellMechanics = Readonly<Record<string, EntryMechanics>>;

/** In beiden Regelversionen gleich: bis zu drei Ziele, je Grad darüber eines mehr, eine Minute mit Konzentration */
export const BLESS: EntryMechanics = {
  ...NO_ENTRY_MECHANICS,
  actions: [
    {
      kind: 'effect',
      targets: { allies: 3, perSlotAbove: 1 },
      duration: { concentration: true, rounds: 10 },
      changes: [
        { kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' },
        { kind: 'd20Dice', scope: { test: 'savingThrow' }, dice: '1W4' },
      ],
    },
  ],
};
