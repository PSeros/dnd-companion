import { type Character, type CharacterId, type Encounter, isDefeated } from '@dnd/domain';

/**
 * Worum es in einem Ereignis geht; Seiten laden nur neu, wenn sie das Thema zeigen.
 * - `table`: was die Leiste zeigt (Zug, Runde, Reihenfolge, wer mitkämpft)
 * - `combat`: was nur die Spielleitung im Kampf sieht (TP und Zustände der Gegner)
 * - `hero:…`: ein Bogen
 */
export type LiveTopic = 'table' | 'combat' | 'notes' | 'sessions' | 'wiki' | `hero:${string}`;

/** `everything` lädt jede offene Seite neu, etwa wenn ein Kampf beginnt oder endet. */
export type LiveTopics = readonly LiveTopic[] | 'everything';

export interface HeroUpdate {
  readonly before: Character;
  readonly after: Character;
}

/** Beide Listen in gleicher Reihenfolge; wer unverändert ist, ist dasselbe Objekt. */
export function changedHeroes(before: readonly Character[], after: readonly Character[]): readonly HeroUpdate[] {
  return after.flatMap((hero, index) => {
    const previous = before[index];
    return previous === undefined || previous === hero ? [] : [{ before: previous, after: hero }];
  });
}

export function heroTopic(characterId: CharacterId): LiveTopic {
  return `hero:${characterId}`;
}

/** Wer zu Boden geht oder wieder aufsteht, ändert auch die Leiste. */
export function heroTopics(updates: readonly HeroUpdate[]): readonly LiveTopic[] {
  const heroes = updates.map(({ after }) => heroTopic(after.id));
  return updates.some(({ before, after }) => isDown(before) !== isDown(after)) ? [...heroes, 'table'] : heroes;
}

function isDown(hero: Character): boolean {
  return hero.state.hitPoints === 0;
}

/** Ein neuer Status betrifft alle: Seitenleiste, Leiste und die Kampfseite wechseln ihre Ansicht. */
export function encounterTopics(before: Encounter, after: Encounter): LiveTopics {
  if (before.status !== after.status) {
    return 'everything';
  }
  return tableFace(before) === tableFace(after) ? ['combat'] : ['combat', 'table'];
}

/** Alles außer den Werten, die nur die Spielleitung sieht: Ein neues Feld zählt so lange zur Leiste, bis es hier fehlt. */
function tableFace(encounter: Encounter): string {
  const { round, turnId, combatants } = encounter;
  const faces = combatants.map((combatant) =>
    combatant.kind === 'foe'
      ? { ...combatant, monster: combatant.monster.name, hitPoints: isDefeated(combatant), conditions: [] }
      : combatant,
  );
  return JSON.stringify({ round, turnId, faces });
}
