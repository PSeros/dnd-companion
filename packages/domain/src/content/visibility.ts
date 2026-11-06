import type { UserId } from '../shared/ids';

export const VISIBILITIES = ['party', 'private', 'selected_users'] as const;
export type Visibility = (typeof VISIBILITIES)[number];

/** Wer einen Beitrag sehen darf. Auch die Spielleitung sieht Privates nur, wenn sie dazu ausgewählt wurde. */
export interface Audience {
  readonly visibility: Visibility;
  readonly authorId: UserId;
  readonly sharedWith: readonly UserId[];
}

/** Was der Verfasser wählt; gültig wird es erst durch `validAudience`. */
export interface AudienceChoice {
  readonly visibility: Visibility;
  readonly sharedWith: readonly UserId[];
}

/** Nur Mitglieder lassen sich auswählen, der Verfasser nicht. Eine Auswahl ohne Personen ist privat. */
export function validAudience(
  choice: AudienceChoice,
  context: { readonly memberIds: readonly UserId[]; readonly authorId: UserId },
): AudienceChoice {
  if (choice.visibility !== 'selected_users') {
    return { visibility: choice.visibility, sharedWith: [] };
  }
  const sharedWith = [...new Set(choice.sharedWith)].filter(
    (id) => context.memberIds.includes(id) && id !== context.authorId,
  );
  return sharedWith.length === 0
    ? { visibility: 'private', sharedWith: [] }
    : { visibility: 'selected_users', sharedWith };
}

export function isVisibleTo(audience: Audience, userId: UserId): boolean {
  if (audience.visibility === 'party' || audience.authorId === userId) {
    return true;
  }
  return audience.visibility === 'selected_users' && audience.sharedWith.includes(userId);
}
