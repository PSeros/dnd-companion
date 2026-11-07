declare const brand: unique symbol;

/** Verhindert, dass IDs verschiedener Entitäten verwechselt werden (z. B. UserId statt CampaignId). */
export type Branded<T, B extends string> = T & { readonly [brand]: B };

export type UserId = Branded<string, 'UserId'>;
export type CampaignId = Branded<string, 'CampaignId'>;
export type InviteToken = Branded<string, 'InviteToken'>;
export type PasswordResetToken = Branded<string, 'PasswordResetToken'>;
export type HomebrewId = Branded<string, 'HomebrewId'>;
export type CharacterId = Branded<string, 'CharacterId'>;
export type InventoryEntryId = Branded<string, 'InventoryEntryId'>;
export type CampaignItemId = Branded<string, 'CampaignItemId'>;
export type EncounterId = Branded<string, 'EncounterId'>;
export type NoteId = Branded<string, 'NoteId'>;
export type PlaySessionId = Branded<string, 'PlaySessionId'>;
export type SessionContributionId = Branded<string, 'SessionContributionId'>;
export type WikiPageId = Branded<string, 'WikiPageId'>;
export type WikiTemplateId = Branded<string, 'WikiTemplateId'>;

export const asUserId = (value: string): UserId => value as UserId;
export const asCampaignId = (value: string): CampaignId => value as CampaignId;
export const asInviteToken = (value: string): InviteToken => value as InviteToken;
export const asPasswordResetToken = (value: string): PasswordResetToken => value as PasswordResetToken;
export const asHomebrewId = (value: string): HomebrewId => value as HomebrewId;
export const asCharacterId = (value: string): CharacterId => value as CharacterId;
export const asInventoryEntryId = (value: string): InventoryEntryId => value as InventoryEntryId;
export const asCampaignItemId = (value: string): CampaignItemId => value as CampaignItemId;
export const asEncounterId = (value: string): EncounterId => value as EncounterId;
export const asNoteId = (value: string): NoteId => value as NoteId;
export const asPlaySessionId = (value: string): PlaySessionId => value as PlaySessionId;
export const asSessionContributionId = (value: string): SessionContributionId => value as SessionContributionId;
export const asWikiPageId = (value: string): WikiPageId => value as WikiPageId;
export const asWikiTemplateId = (value: string): WikiTemplateId => value as WikiTemplateId;
