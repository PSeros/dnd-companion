import type { HomebrewEntry, HomebrewId, UserId } from '@dnd/domain';
import { HomebrewNotFoundError } from '../errors';
import type { ReadRepositories } from '../ports/unitOfWork';

/** Fremde Einträge gelten als nicht vorhanden – ihre Existenz wird nicht verraten. */
export async function loadOwnHomebrewEntry(
  homebrew: ReadRepositories['homebrew'],
  input: { readonly actorId: UserId; readonly id: HomebrewId },
): Promise<HomebrewEntry> {
  const entry = await homebrew.findById(input.id);
  if (entry === null || entry.ownerId !== input.actorId) {
    throw new HomebrewNotFoundError(input.id);
  }
  return entry;
}
