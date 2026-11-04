import {
  CampaignItemNotFoundError,
  CampaignNotFoundError,
  CharacterNotFoundError,
  CompendiumEntryNotFoundError,
  ConcurrentModificationError,
  HomebrewNotFoundError,
  InvalidCharacterBuildError,
  InvalidLevelUpError,
  InviteNotFoundError,
  UnreadableImageError,
} from '@dnd/application';
import {
  AttunementError,
  CampaignEditionMismatchError,
  CampaignPermissionError,
  CharacterPermissionError,
  CharacterSpellNotFoundError,
  DeathSaveNotPossibleError,
  DuplicateSpellError,
  HomebrewEditionMismatchError,
  HomebrewPermissionError,
  InvalidCampaignError,
  InvalidCharacterNameError,
  InvalidCharacterNotesError,
  InvalidAdjustmentError,
  InvalidCharacterProfileError,
  InvalidCoinAmountError,
  InvalidContainerError,
  InvalidHitPointChangeError,
  InvalidHomebrewError,
  InvalidInventoryEntryError,
  InvalidInviteError,
  InvalidPortraitError,
  InvalidSlotHealingRollError,
  InvalidSpellSlotError,
  InventoryEntryNotFoundError,
  InviteNotUsableError,
  NotASpellcastingClassError,
  NotCampaignMemberError,
  NotEnoughCoinsError,
  NotEnoughResourceError,
  ResourcePoolNotFoundError,
  RestNotPossibleError,
  TooManyAdjustmentsError,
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
  [NotEnoughResourceError, 'errors.notEnoughResource'],
  [ResourcePoolNotFoundError, 'errors.invalidInput'],
  [InvalidHitPointChangeError, 'errors.invalidInput'],
  [DeathSaveNotPossibleError, 'errors.deathSaveNotPossible'],
  [RestNotPossibleError, 'errors.restNotPossible'],
  [InvalidSlotHealingRollError, 'errors.slotHealingRoll'],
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
  const match = MESSAGE_KEYS.find(([errorClass]) => error instanceof errorClass);
  return match?.[1] ?? null;
}
