import { type Encounter, type FoeCombatant, setInitiative, updateFoes } from './encounter';

/**
 * Gleiche Gegner handeln zusammen: Eine Gruppe würfelt einmal einen W20 und addiert ihren Initiativebonus. Schaltet
 * die Spielleitung die Gruppe auf „einzeln“, würfelt jeder Gegner für sich. Wer schon Initiative hat, behält sie, damit
 * „Würfeln“ nichts überschreibt, was die Spielleitung eingetragen hat.
 */
export function rollFoeInitiative(encounter: Encounter, rollD20: () => number): Encounter {
  return rolledFor(
    encounter,
    foesOf(encounter).filter((foe) => foe.initiative === null),
    rollD20,
  );
}

/** Würfelt für die genannten Gegner neu, auch wenn sie schon Initiative haben; eine gemeinsame Gruppe einmal. */
export function rerollInitiative(encounter: Encounter, ids: readonly string[], rollD20: () => number): Encounter {
  return rolledFor(
    encounter,
    foesOf(encounter).filter((foe) => ids.includes(foe.id)),
    rollD20,
  );
}

/** Ab jetzt würfelt jeder Gegner der Gruppe für sich; die bisherigen Werte bleiben, bis neu gewürfelt wird. */
export function splitGroupInitiative(encounter: Encounter, groupId: string): Encounter {
  return updateFoes(encounter, idsOfGroup(encounter, groupId), (foe) => ({ ...foe, individualInitiative: true }));
}

/** Die Gruppe teilt wieder eine Initiative, die ihres ersten Gegners. */
export function joinGroupInitiative(encounter: Encounter, groupId: string): Encounter {
  const [first] = groupOf(encounter, groupId).toSorted((a, b) => a.number - b.number);
  return updateFoes(encounter, idsOfGroup(encounter, groupId), (foe) => ({
    ...foe,
    individualInitiative: false,
    initiative: first?.initiative ?? null,
  }));
}

function rolledFor(encounter: Encounter, foes: readonly FoeCombatant[], rollD20: () => number): Encounter {
  const parties = new Map<string, readonly FoeCombatant[]>();
  for (const foe of foes) {
    const key = foe.individualInitiative ? foe.id : foe.groupId;
    parties.set(key, [...(parties.get(key) ?? []), foe]);
  }
  return [...parties.values()].reduce((current, [first, ...others]) => {
    if (first === undefined) {
      return current;
    }
    const ids = [first, ...others].map((foe) => foe.id);
    return setInitiative(current, ids, rollD20() + first.monster.initiative);
  }, encounter);
}

function foesOf(encounter: Encounter): readonly FoeCombatant[] {
  return encounter.combatants.filter((combatant): combatant is FoeCombatant => combatant.kind === 'foe');
}

function groupOf(encounter: Encounter, groupId: string): readonly FoeCombatant[] {
  return foesOf(encounter).filter((foe) => foe.groupId === groupId);
}

function idsOfGroup(encounter: Encounter, groupId: string): readonly string[] {
  return groupOf(encounter, groupId).map((foe) => foe.id);
}
