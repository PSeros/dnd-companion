import {
  type Campaign,
  type CampaignId,
  type CampaignMember,
  type CampaignRole,
  type CampaignRules,
  CAMPAIGN_ROLES,
  canRemoveMember,
  type Edition,
  hasCampaignPermission,
  requireRole,
  type UserId,
} from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory, UserSummary } from '../ports/userDirectory';
import { loadCampaignForMember } from './loadCampaignForMember';

export interface CampaignMemberView {
  readonly userId: UserId;
  /** null, wenn das Benutzerkonto nicht mehr existiert */
  readonly displayName: string | null;
  readonly role: CampaignRole;
  readonly joinedAt: Date;
  readonly isViewer: boolean;
  readonly canRemove: boolean;
}

export interface CampaignOverview {
  readonly id: CampaignId;
  readonly name: string;
  readonly description: string;
  readonly edition: Edition;
  readonly createdAt: Date;
  readonly rules: CampaignRules;
  readonly viewerRole: CampaignRole;
  readonly permissions: {
    readonly manageInvites: boolean;
    readonly manageMembers: boolean;
    readonly editSettings: boolean;
  };
  readonly members: readonly CampaignMemberView[];
}

export class GetCampaignOverview {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<CampaignOverview> {
    const campaign = await this.deps.unitOfWork.read(({ campaigns }) =>
      loadCampaignForMember(campaigns, input.campaignId, input.actorId),
    );
    const users = await this.deps.users.findByIds(campaign.members.map((member) => member.userId));
    return toOverview(campaign, input.actorId, users);
  }
}

function toOverview(campaign: Campaign, viewerId: UserId, users: readonly UserSummary[]): CampaignOverview {
  const viewerRole = requireRole(campaign, viewerId);
  const displayNames = new Map(users.map((user) => [user.id, user.displayName]));
  return {
    id: campaign.id,
    name: campaign.name,
    description: campaign.description,
    edition: campaign.edition,
    createdAt: campaign.createdAt,
    rules: campaign.rules,
    viewerRole,
    permissions: {
      manageInvites: hasCampaignPermission(viewerRole, 'manageInvites'),
      manageMembers: hasCampaignPermission(viewerRole, 'manageMembers'),
      editSettings: hasCampaignPermission(viewerRole, 'editSettings'),
    },
    members: campaign.members
      .map((member) => toMemberView({ campaign, viewerId, member, displayName: displayNames.get(member.userId) }))
      .sort(byRoleThenName),
  };
}

function toMemberView(context: {
  campaign: Campaign;
  viewerId: UserId;
  member: CampaignMember;
  displayName: string | undefined;
}): CampaignMemberView {
  const change = { actorId: context.viewerId, memberId: context.member.userId };
  return {
    userId: context.member.userId,
    displayName: context.displayName ?? null,
    role: context.member.role,
    joinedAt: context.member.joinedAt,
    isViewer: context.member.userId === context.viewerId,
    canRemove: canRemoveMember(context.campaign, change),
  };
}

function byRoleThenName(a: CampaignMemberView, b: CampaignMemberView): number {
  const byRole = CAMPAIGN_ROLES.indexOf(a.role) - CAMPAIGN_ROLES.indexOf(b.role);
  return byRole !== 0 ? byRole : (a.displayName ?? '').localeCompare(b.displayName ?? '', 'de');
}
