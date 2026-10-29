import type { Character, CharacterId, UserId } from '@dnd/domain';
import { CharacterNotFoundError } from '../errors';
import type { CharacterRepository } from '../ports/characterRepository';

/** Fremde Charaktere gelten als nicht vorhanden – ihre Existenz wird nicht verraten. */
export async function loadOwnCharacter(
  characters: CharacterRepository,
  input: { readonly actorId: UserId; readonly characterId: CharacterId },
): Promise<Character> {
  const character = await characters.findById(input.characterId);
  if (character === null || character.ownerId !== input.actorId) {
    throw new CharacterNotFoundError(input.characterId);
  }
  return character;
}
