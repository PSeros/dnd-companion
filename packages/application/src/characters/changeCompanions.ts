import {
  type Character,
  type CharacterId,
  type Companion,
  damageCompanion,
  grantCompanionTemporaryHitPoints,
  healCompanion,
  MAX_CALLED_AT_ONCE,
  type Monster,
  newCompanions,
  updateCompanion,
  type UserId,
  withAddedCompanions,
  withCompanions,
  withFavoriteCreature,
  withFavoriteCreatures,
  withoutCreature,
  withoutFavoriteCreature,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { CompendiumEntryNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import { loadOwnCharacter } from './loadOwnCharacter';

export type CompanionAmountKind = 'damage' | 'heal' | 'temporaryHitPoints';

/** Die Favoriten sind die Liste; aus ihr ruft man 1 bis n Wesen und schickt sie wieder weg. */
export type CompanionChange =
  | { readonly kind: 'favorite' | 'unfavorite' | 'dismiss'; readonly creatureId: string }
  | { readonly kind: 'call'; readonly creatureId: string; readonly count: number }
  | { readonly kind: CompanionAmountKind; readonly companionId: string; readonly amount: number };

const AMOUNTS: Readonly<Record<CompanionAmountKind, (companion: Companion, amount: number) => Companion>> = {
  damage: damageCompanion,
  heal: healCompanion,
  temporaryHitPoints: grantCompanionTemporaryHitPoints,
};

interface ChangeContext {
  readonly change: CompanionChange;
  readonly monsters: readonly Monster[];
}

/** Nur der Besitzer; die Kreaturen kommen aus dem Bestiarium der Regelversion des Charakters. */
export class ChangeCompanions {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock; readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: CompanionChange;
  }): Promise<void> {
    const needsBestiary = input.change.kind === 'favorite' || input.change.kind === 'call';
    const monsters = needsBestiary ? await this.deps.catalog.monsters() : [];
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      await characters.save(this.changed(character, { change: input.change, monsters }));
    });
  }

  private changed(character: Character, context: ChangeContext): Character {
    const { change, monsters } = context;
    const { favoriteCreatureIds, companions } = character;
    const now = this.deps.clock.now();
    switch (change.kind) {
      case 'favorite': {
        const { id } = creatureOf(change.creatureId, { character, monsters });
        return withFavoriteCreatures(character, withFavoriteCreature(favoriteCreatureIds, id), now);
      }
      case 'unfavorite': {
        const remaining = withCompanions(character, withoutCreature(companions, change.creatureId), now);
        return withFavoriteCreatures(remaining, withoutFavoriteCreature(favoriteCreatureIds, change.creatureId), now);
      }
      case 'call':
        return withCompanions(character, this.called(character, { ...change, monsters }), now);
      case 'dismiss':
        return withCompanions(character, withoutCreature(companions, change.creatureId), now);
      default:
        return withCompanions(
          character,
          updateCompanion(companions, {
            id: change.companionId,
            update: (companion) => AMOUNTS[change.kind](companion, change.amount),
          }),
          now,
        );
    }
  }

  /** Sind schon Wesen dieser Kreatur da, bleibt es dabei: Ein doppelter Klick ruft nicht nach. */
  private called(
    character: Character,
    call: { readonly creatureId: string; readonly count: number; readonly monsters: readonly Monster[] },
  ): readonly Companion[] {
    const { companions } = character;
    if (companions.some(({ creature }) => creature.id === call.creatureId)) {
      return companions;
    }
    const creature = creatureOf(call.creatureId, { character, monsters: call.monsters });
    const count = Math.min(Math.max(1, call.count), MAX_CALLED_AT_ONCE);
    const ids = Array.from({ length: count }, () => this.deps.ids.next());
    return withAddedCompanions(companions, newCompanions(creature, ids));
  }
}

function creatureOf(
  creatureId: string,
  context: { readonly character: Character; readonly monsters: readonly Monster[] },
): Monster {
  const creature = context.monsters.find(
    (monster) => monster.id === creatureId && monster.edition === context.character.edition,
  );
  if (creature === undefined) {
    throw new CompendiumEntryNotFoundError('monster', creatureId);
  }
  return creature;
}
