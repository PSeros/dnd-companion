import {
  AccountNotFoundError,
  CampaignItemNotFoundError,
  CampaignNotFoundError,
  CharacterNotFoundError,
  CompendiumEntryNotFoundError,
  ConcurrentModificationError,
  EncounterImportError,
  EncounterNotFoundError,
  HomebrewNotFoundError,
  InvalidCharacterBuildError,
  InvalidLevelUpError,
  InviteNotFoundError,
  NotInstanceAdminError,
  PasswordResetLinkUnusableError,
  UnreadableImageError,
  NoteNotFoundError,
  PlaySessionNotFoundError,
  SessionContributionNotFoundError,
  WikiPageNotFoundError,
  WikiTemplateNotFoundError,
} from '@dnd/application';
import {
  AttunementError,
  CampaignEditionMismatchError,
  CampaignPermissionError,
  CharacterPermissionError,
  CharacterSpellNotFoundError,
  CompanionError,
  DeathSaveNotPossibleError,
  DuplicateSpellError,
  EncounterError,
  HomebrewEditionMismatchError,
  HomebrewPermissionError,
  InvalidCampaignError,
  InvalidCharacterNameError,
  InvalidCharacterNotesError,
  InvalidAdjustmentError,
  InvalidCharacterProfileError,
  InvalidCoinAmountError,
  InvalidContainerError,
  InvalidFoeChangeError,
  InvalidHitPointChangeError,
  InvalidHomebrewError,
  InvalidInventoryEntryError,
  InvalidInviteError,
  InvalidPlaySessionError,
  InvalidPortraitError,
  InvalidSlotHealingRollError,
  InvalidCastTargetsError,
  InvalidSpellSlotError,
  InvalidWikiContentError,
  InventoryEntryNotFoundError,
  InviteNotUsableError,
  NotASpellcastingClassError,
  NotePermissionError,
  NoteTaskChangedError,
  NotCampaignMemberError,
  NotEnoughCoinsError,
  NotEnoughResourceError,
  ResourcePoolNotFoundError,
  RestNotPossibleError,
  SecretBlockNotAllowedError,
  SessionContributionPermissionError,
  TooManyAdjustmentsError,
  WikiPagePermissionError,
  WildShapeError,
} from '@dnd/domain';

type ErrorClass = abstract new (...args: never[]) => Error;

const MESSAGE_KEYS: ReadonlyArray<readonly [ErrorClass, string]> = [
  [CampaignNotFoundError, 'errors.campaignNotFound'],
  [CampaignItemNotFoundError, 'errors.campaignItemNotFound'],
  [NotCampaignMemberError, 'errors.campaignNotFound'],
  [CampaignPermissionError, 'errors.permissionDenied'],
  [ConcurrentModificationError, 'errors.concurrentModification'],
  [InviteNotFoundError, 'errors.inviteNotFound'],
  [NotInstanceAdminError, 'errors.permissionDenied'],
  [AccountNotFoundError, 'errors.accountNotFound'],
  [PasswordResetLinkUnusableError, 'errors.passwordResetLinkUnusable'],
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
  [InvalidLevelUpError, 'errors.levelUpInvalid'],
  [InvalidAdjustmentError, 'errors.adjustmentName'],
  [TooManyAdjustmentsError, 'errors.tooManyAdjustments'],
  [InvalidPortraitError, 'errors.portraitInvalid'],
  [UnreadableImageError, 'errors.portraitUnreadable'],
  [InvalidCharacterNotesError, 'errors.notesTooLong'],
  [InvalidCharacterProfileError, 'errors.profileTooLong'],
  [CampaignEditionMismatchError, 'errors.editionMismatch'],
  [CompendiumEntryNotFoundError, 'errors.compendiumEntryNotFound'],
  [InventoryEntryNotFoundError, 'errors.inventoryEntryNotFound'],
  [InvalidInventoryEntryError, 'errors.invalidInput'],
  [InvalidCoinAmountError, 'errors.invalidInput'],
  [InvalidContainerError, 'errors.invalidContainer'],
  [NotEnoughCoinsError, 'errors.notEnoughCoins'],
  [DuplicateSpellError, 'errors.duplicateSpell'],
  [CharacterSpellNotFoundError, 'errors.characterSpellNotFound'],
  [NotASpellcastingClassError, 'errors.invalidInput'],
  [InvalidSpellSlotError, 'errors.invalidSpellSlot'],
  [InvalidCastTargetsError, 'errors.invalidCastTargets'],
  [NotEnoughResourceError, 'errors.notEnoughResource'],
  [ResourcePoolNotFoundError, 'errors.invalidInput'],
  [InvalidHitPointChangeError, 'errors.invalidInput'],
  [DeathSaveNotPossibleError, 'errors.deathSaveNotPossible'],
  [RestNotPossibleError, 'errors.restNotPossible'],
  [InvalidSlotHealingRollError, 'errors.slotHealingRoll'],
  [InvalidFoeChangeError, 'errors.invalidInput'],
  [EncounterNotFoundError, 'errors.encounterNotFound'],
  [EncounterImportError, 'errors.encounterImport'],
  [NoteNotFoundError, 'errors.noteNotFound'],
  [NotePermissionError, 'errors.permissionDenied'],
  [NoteTaskChangedError, 'errors.concurrentModification'],
  [PlaySessionNotFoundError, 'errors.playSessionNotFound'],
  [SessionContributionNotFoundError, 'errors.playSessionNotFound'],
  [SessionContributionPermissionError, 'errors.permissionDenied'],
  [InvalidPlaySessionError, 'errors.invalidInput'],
  [WikiPageNotFoundError, 'errors.wikiPageNotFound'],
  [WikiTemplateNotFoundError, 'errors.wikiTemplateNotFound'],
  [WikiPagePermissionError, 'errors.permissionDenied'],
  [InvalidWikiContentError, 'errors.invalidInput'],
  [SecretBlockNotAllowedError, 'errors.secretBlockNotAllowed'],
];

/** Meldungsschlüssel für erwartbare Fehler; null heißt: unerwartet, weiterwerfen. */
export function userFacingMessageKey(error: unknown): string | null {
  if (error instanceof InviteNotUsableError) {
    return `invite.unusable.${error.status}`;
  }
  if (error instanceof AttunementError) {
    return `errors.attunement.${error.reason}`;
  }
  if (error instanceof WildShapeError) {
    return `errors.wildShape.${error.reason}`;
  }
  if (error instanceof CompanionError) {
    return `errors.companion.${error.reason}`;
  }
  if (error instanceof EncounterError) {
    return `errors.encounter.${error.reason}`;
  }
  const match = MESSAGE_KEYS.find(([errorClass]) => error instanceof errorClass);
  return match?.[1] ?? null;
}
