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

/** Der Betrag wird am Tisch gewürfelt und eingetippt. */
export const CURE_WOUNDS: EntryMechanics = {
  ...NO_ENTRY_MECHANICS,
  actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
};

export function findFamiliar(creatures: readonly string[]): EntryMechanics {
  return { ...NO_ENTRY_MECHANICS, actions: [{ kind: 'summon', creatures, count: 1, exclusive: true }] };
}

/** Für die Prüfung, dass jeder Name im Bestiarium steht */
export function summonedCreatures(curated: CuratedSpellMechanics): readonly string[] {
  return Object.values(curated).flatMap(({ actions }) =>
    actions.flatMap((action) => (action.kind === 'summon' ? action.creatures : [])),
  );
}
