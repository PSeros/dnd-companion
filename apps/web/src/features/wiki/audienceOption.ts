import type { Visibility } from '@dnd/domain';

/** Was der Auswähler anbietet: „Privat + SL“ ist fachlich „Ausgewählte“ mit genau der Spielleitung. */
export type AudienceOption = Visibility | 'private_with_gm';

export interface AudienceValue {
  readonly visibility: Visibility;
  readonly sharedWith: readonly string[];
}

export function audienceOptionOf(value: AudienceValue, gmUserId: string | null): AudienceOption {
  const onlyGm = gmUserId !== null && value.sharedWith.length === 1 && value.sharedWith[0] === gmUserId;
  return value.visibility === 'selected_users' && onlyGm ? 'private_with_gm' : value.visibility;
}

export function audienceFromOption(
  option: AudienceOption,
  context: { readonly sharedWith: readonly string[]; readonly gmUserId: string | null },
): AudienceValue {
  if (option === 'private_with_gm') {
    return { visibility: 'selected_users', sharedWith: context.gmUserId === null ? [] : [context.gmUserId] };
  }
  return { visibility: option, sharedWith: option === 'selected_users' ? context.sharedWith : [] };
}

/** Die Spielleitung braucht „Privat + SL“ nicht, ihr „Privat“ ist genau das. */
export function audienceOptions(gmUserId: string | null): readonly AudienceOption[] {
  return gmUserId === null
    ? ['party', 'private', 'selected_users']
    : ['party', 'private', 'private_with_gm', 'selected_users'];
}
