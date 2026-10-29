import {
  CampaignNotFoundError,
  CharacterNotFoundError,
  ConcurrentModificationError,
  HomebrewNotFoundError,
  InvalidCharacterBuildError,
  InviteNotFoundError,
  UnreadableImageError,
} from '@dnd/application';
import {
  CampaignPermissionError,
  CharacterPermissionError,
  HomebrewEditionMismatchError,
  HomebrewPermissionError,
  InvalidCampaignError,
  InvalidCharacterNameError,
  InvalidCharacterNotesError,
  InvalidHomebrewError,
  InvalidInviteError,
  InvalidPortraitError,
  InviteNotUsableError,
  NotCampaignMemberError,
} from '@dnd/domain';

type ErrorClass = abstract new (...args: never[]) => Error;

const MESSAGE_KEYS: ReadonlyArray<readonly [ErrorClass, string]> = [
  [CampaignNotFoundError, 'errors.campaignNotFound'],
  [NotCampaignMemberError, 'errors.campaignNotFound'],
  [CampaignPermissionError, 'errors.permissionDenied'],
  [ConcurrentModificationError, 'errors.concurrentModification'],
  [InviteNotFoundError, 'errors.inviteNotFound'],
  [InvalidCampaignError, 'errors.invalidInput'],
  [InvalidInviteError, 'errors.invalidInput'],
  [HomebrewNotFoundError, 'errors.homebrewNotFound'],
  [HomebrewPermissionError, 'errors.permissionDenied'],
  [HomebrewEditionMismatchError, 'errors.homebrewEditionMismatch'],
  [InvalidHomebrewError, 'errors.invalidInput'],
  [CharacterNotFoundError, 'errors.characterNotFound'],
  [CharacterPermissionError, 'errors.permissionDenied'],
  [InvalidCharacterNameError, 'errors.characterName'],
  [InvalidCharacterBuildError, 'errors.characterBuildIncomplete'],
  [InvalidPortraitError, 'errors.portraitInvalid'],
  [UnreadableImageError, 'errors.portraitUnreadable'],
  [InvalidCharacterNotesError, 'errors.notesTooLong'],
];

/** Meldungsschlüssel für erwartbare Fehler; null heißt: unerwartet, weiterwerfen. */
export function userFacingMessageKey(error: unknown): string | null {
  if (error instanceof InviteNotUsableError) {
    return `invite.unusable.${error.status}`;
  }
  const match = MESSAGE_KEYS.find(([errorClass]) => error instanceof errorClass);
  return match?.[1] ?? null;
}
