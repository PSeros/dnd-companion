import type { Character, EffectCondition } from '@dnd/domain';
import type { StateChange } from '../characters/stateChange';
import type { ConditionNameOf } from '../compendium/conditionNames';
import type { Repositories } from '../ports/unitOfWork';
import type { EncounterLogEntry } from './encounterLog';
import { heroTopics, type LiveTopic } from './liveTopics';
import { rosterEntries } from './recordCompanionChange';

interface HeroChange {
  readonly before: Character;
  readonly after: Character;
  readonly change: StateChange;
  /** Name des Zaubers, wenn er jemanden erreicht oder gerufen hat */
  readonly spellOnTargets: string | null;
  readonly conditionName: ConditionNameOf;
}

/** Läuft ein Kampf, sieht die Spielleitung die Änderung sofort und im Verlauf. */
export async function recordHeroChange(
  repositories: Pick<Repositories, 'encounters' | 'events'>,
  input: HeroChange,
): Promise<void> {
  const { campaignId } = input.before;
  if (campaignId === null) {
    return;
  }
  const encounter = await repositories.encounters.findLive(campaignId);
  if (encounter === null) {
    return;
  }
  // Vor dem Start zeigt die Leiste den Initiativebonus, und den kann jede Änderung am Bogen verschieben.
  const prompt: readonly LiveTopic[] = encounter.status === 'initiative' ? ['table'] : [];
  await repositories.events.record(campaignId, {
    topics: [...heroTopics([input]), ...prompt],
    entries: entriesOf(input, encounter.round),
  });
}

function entriesOf(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  const { before, after } = input;
  return [
    ...spellEntries(input, round),
    ...hitPointEntries(input, round),
    ...conditionEntries(input, round),
    ...exhaustionEntries({ before, after, round, conditionName: input.conditionName }),
    ...rosterEntries({ before: before.companions, after: after.companions, round }),
  ];
}

function spellEntries(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  return input.spellOnTargets === null
    ? []
    : [{ kind: 'effectCast', round, name: input.before.name, spell: input.spellOnTargets }];
}

function conditionEntries(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  const { before, after, conditionName } = input;
  const { name } = before;
  const held = conditionsOf(before);
  const holds = conditionsOf(after);
  return [
    ...holds
      .filter((condition) => !held.includes(condition))
      .map((condition) => ({ kind: 'condition', round, name, condition: conditionName(condition) }) as const),
    ...held
      .filter((condition) => !holds.includes(condition))
      .map((condition) => ({ kind: 'conditionEnded', round, name, condition: conditionName(condition) }) as const),
  ];
}

/** Steigt oder sinkt die Stufe, steht die neue im Verlauf; bei 0 endet die Erschöpfung. */
export function exhaustionEntries(input: {
  readonly before: Character;
  readonly after: Character;
  readonly round: number;
  readonly conditionName: ConditionNameOf;
}): readonly EncounterLogEntry[] {
  const { before, after, round } = input;
  const level = after.state.exhaustion;
  if (level === before.state.exhaustion) {
    return [];
  }
  const name = input.conditionName('exhaustion');
  return level === 0
    ? [{ kind: 'conditionEnded', round, name: before.name, condition: name }]
    : [{ kind: 'condition', round, name: before.name, condition: `${name} ${level}` }];
}

function conditionsOf(hero: Character): readonly EffectCondition[] {
  return hero.state.effects.flatMap(({ condition }) => (condition === undefined ? [] : [condition]));
}

function hitPointEntries(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  const { before, after, change } = input;
  if (change.kind !== 'damage' && change.kind !== 'heal' && change.kind !== 'temporaryHitPoints') {
    return [];
  }
  const { name } = before;
  const dropped = before.state.hitPoints > 0 && after.state.hitPoints === 0;
  return [
    { kind: change.kind, round, name, amount: change.amount },
    ...(dropped ? [{ kind: 'dropped', round, name } as const] : []),
  ];
}
