import {
  bondedCreature,
  type Character,
  type CharacterId,
  type Companion,
  type CompanionBond,
  companionBondOf,
  CompanionError,
  damageCompanion,
  endEffect,
  endEffectsWithoutTemporaryHitPoints,
  grantCompanionTemporaryHitPoints,
  healCompanion,
  MAX_CALLED_AT_ONCE,
  type Monster,
  newCompanions,
  resolveBuild,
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
import { recordCompanionChange } from '../encounters/recordCompanionChange';
import { CompendiumEntryNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { CompanionAmountKind, CompanionChange } from './companionChange';
import { buildCatalogFor } from './buildOptions';
import { loadOwnCharacter } from './loadOwnCharacter';

const AMOUNTS: Readonly<Record<CompanionAmountKind, (companion: Companion, amount: number) => Companion>> = {
  damage: damageCompanion,
  heal: healCompanion,
  temporaryHitPoints: grantCompanionTemporaryHitPoints,
};

function memberUpdate(
  change: Extract<CompanionChange, { readonly companionId: string }>,
): (companion: Companion) => Companion {
  return change.kind === 'endEffect'
    ? (companion) => endEffect(companion, change.effectId)
    : (companion) => AMOUNTS[change.kind](companion, change.amount);
}

interface ChangeContext {
  readonly change: CompanionChange;
  readonly monsters: readonly Monster[];
  readonly bond: CompanionBond | null;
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
    await this.deps.unitOfWork.run(async (repositories) => {
      const before = await loadOwnCharacter(repositories.characters, input);
      const bond = await this.bondFor(before, input.change);
      const changed = this.changed(before, { change: input.change, monsters, bond });
      const after = endEffectsWithoutTemporaryHitPoints(changed, this.deps.clock.now());
      await repositories.characters.save(after);
      await recordCompanionChange(repositories, { before, after, change: input.change });
    });
  }

  private changed(character: Character, context: ChangeContext): Character {
    const { change, monsters, bond } = context;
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
        return withCompanions(character, this.called(character, { ...change, monsters, bond }), now);
      case 'dismiss':
        return withCompanions(character, withoutCreature(companions, change.creatureId), now);
      default:
        return withCompanions(
          character,
          updateCompanion(companions, { id: change.companionId, update: memberUpdate(change) }),
          now,
        );
    }
  }

  /** Sind schon Wesen dieser Kreatur da, bleibt es dabei: Ein doppelter Klick ruft nicht nach. */
  private called(
    character: Character,
    call: {
      readonly creatureId: string;
      readonly count: number;
      readonly monsters: readonly Monster[];
      readonly bond: CompanionBond | null;
    },
  ): readonly Companion[] {
    const { companions } = character;
    if (companions.some(({ creature }) => creature.id === call.creatureId)) {
      return companions;
    }
    const creature = creatureOf(call.creatureId, { character, monsters: call.monsters });
    const count = Math.min(Math.max(1, call.count), MAX_CALLED_AT_ONCE);
    const ids = Array.from({ length: count }, () => this.deps.ids.next());
    return withAddedCompanions(
      companions,
      newCompanions(call.bond === null ? creature : bondedCreature(creature, call.bond), ids),
    );
  }

  /** null ohne Bund; wer ihn verlangt, ohne das Merkmal zu haben, bekommt eine Absage. */
  private async bondFor(character: Character, change: CompanionChange): Promise<CompanionBond | null> {
    if (change.kind !== 'call' || !change.bonded) {
      return null;
    }
    const bond = companionBondOf(
      resolveBuild(character.build, await buildCatalogFor(this.deps.catalog, character.edition)),
    );
    if (bond === null) {
      throw new CompanionError('noBond');
    }
    return bond;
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
