import type { HomebrewEntry, HomebrewId, UserId } from '@dnd/domain';
import { HomebrewNotFoundError } from '../errors';
import type { HomebrewRepository } from '../ports/homebrewRepository';

/** Fremde Einträge gelten als nicht vorhanden – ihre Existenz wird nicht verraten. */
export async function loadOwnHomebrewEntry(
  homebrew: HomebrewRepository,
  input: { readonly actorId: UserId; readonly id: HomebrewId },
): Promise<HomebrewEntry> {
  const entry = await homebrew.findById(input.id);
  if (entry === null || entry.ownerId !== input.actorId) {
    throw new HomebrewNotFoundError(input.id);
  }
  return entry;
}
