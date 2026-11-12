import type { CampaignId, UserId } from '../shared/ids';
import { type CampaignPermission, type CampaignRole, hasCampaignPermission } from './campaignRole';
import { type CampaignRules, DEFAULT_CAMPAIGN_RULES } from './campaignRules';
import type { Edition } from './edition';

const MAX_NAME_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 2000;

export interface CampaignMember {
  readonly userId: UserId;
  readonly role: CampaignRole;
  readonly joinedAt: Date;
}

export interface Campaign {
  readonly id: CampaignId;
  readonly name: string;
  readonly description: string;
  readonly edition: Edition;
  readonly createdAt: Date;
  readonly members: readonly CampaignMember[];
  readonly rules: CampaignRules;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export interface NewCampaign {
  readonly id: CampaignId;
  readonly name: string;
  readonly description: string;
  readonly edition: Edition;
  readonly gameMasterId: UserId;
  readonly createdAt: Date;
}

export interface MemberChange {
  readonly actorId: UserId;
  readonly memberId: UserId;
}

export class InvalidCampaignError extends Error {
  constructor(reason: string) {
    super(`Ungültiges Abenteuer: ${reason}`);
    this.name = 'InvalidCampaignError';
  }
}

export class AlreadyCampaignMemberError extends Error {
  constructor(userId: UserId) {
    super(`Benutzer ${userId} ist bereits Mitglied des Abenteuers`);
    this.name = 'AlreadyCampaignMemberError';
  }
}

export class NotCampaignMemberError extends Error {
  constructor(userId: UserId) {
    super(`Benutzer ${userId} ist kein Mitglied des Abenteuers`);
    this.name = 'NotCampaignMemberError';
  }
}

export class CampaignPermissionError extends Error {
  constructor(action: string) {
    super(`Keine Berechtigung für: ${action}`);
    this.name = 'CampaignPermissionError';
  }
}

export function createCampaign(input: NewCampaign): Campaign {
  return {
    id: input.id,
    name: validName(input.name),
    description: validDescription(input.description),
    edition: input.edition,
    createdAt: input.createdAt,
    members: [{ userId: input.gameMasterId, role: 'gm', joinedAt: input.createdAt }],
    rules: DEFAULT_CAMPAIGN_RULES,
    version: 0,
  };
}

export function roleOf(campaign: Campaign, userId: UserId): CampaignRole | undefined {
  return campaign.members.find((member) => member.userId === userId)?.role;
}

export function memberIdsOf(campaign: Campaign): readonly UserId[] {
  return campaign.members.map((member) => member.userId);
}

export function requireRole(campaign: Campaign, userId: UserId): CampaignRole {
  const role = roleOf(campaign, userId);
  if (role === undefined) {
    throw new NotCampaignMemberError(userId);
  }
  return role;
}

export function assertCampaignPermission(campaign: Campaign, userId: UserId, permission: CampaignPermission): void {
  if (!hasCampaignPermission(requireRole(campaign, userId), permission)) {
    throw new CampaignPermissionError(permission);
  }
}

export function addMember(campaign: Campaign, member: CampaignMember): Campaign {
  if (roleOf(campaign, member.userId) !== undefined) {
    throw new AlreadyCampaignMemberError(member.userId);
  }
  return { ...campaign, members: [...campaign.members, member] };
}

export function removeMember(campaign: Campaign, change: MemberChange): Campaign {
  if (!canRemoveMember(campaign, change)) {
    throw new CampaignPermissionError('removeMember');
  }
  return { ...campaign, members: campaign.members.filter((member) => member.userId !== change.memberId) };
}

/** Optionale Regeln wie die Traglast legt nur die Spielleitung fest. */
export function changeCampaignRules(
  campaign: Campaign,
  change: { readonly actorId: UserId; readonly rules: CampaignRules },
): Campaign {
  assertCampaignPermission(campaign, change.actorId, 'editSettings');
  return { ...campaign, rules: change.rules };
}

/** Name und Beschreibung bleiben nach dem Anlegen Sache der Spielleitung. */
export function changeCampaignDetails(
  campaign: Campaign,
  change: { readonly actorId: UserId; readonly name: string; readonly description: string },
): Campaign {
  assertCampaignPermission(campaign, change.actorId, 'editSettings');
  return { ...campaign, name: validName(change.name), description: validDescription(change.description) };
}

/** Die Spielleitung verwaltet die Mitspieler – sich selbst kann sie nicht entfernen. */
export function canManageMember(campaign: Campaign, change: MemberChange): boolean {
  const actorRole = requireRole(campaign, change.actorId);
  const memberRole = requireRole(campaign, change.memberId);
  return hasCampaignPermission(actorRole, 'manageMembers') && memberRole !== 'gm';
}

export function canRemoveMember(campaign: Campaign, change: MemberChange): boolean {
  const isLeaving = change.actorId === change.memberId;
  if (isLeaving) {
    // Der SL kann sein Abenteuer nicht verlassen – sonst bliebe es ohne Verantwortlichen zurück.
    return requireRole(campaign, change.memberId) !== 'gm';
  }
  return canManageMember(campaign, change);
}

function validName(name: string): string {
  const trimmed = name.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_NAME_LENGTH) {
    throw new InvalidCampaignError(`Name muss 1–${MAX_NAME_LENGTH} Zeichen lang sein`);
  }
  return trimmed;
}

function validDescription(description: string): string {
  const trimmed = description.trim();
  if (trimmed.length > MAX_DESCRIPTION_LENGTH) {
    throw new InvalidCampaignError(`Beschreibung darf höchstens ${MAX_DESCRIPTION_LENGTH} Zeichen lang sein`);
  }
  return trimmed;
}
