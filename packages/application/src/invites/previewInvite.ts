import {
  type AssignableRole,
  type Edition,
  inviteStatus,
  type InviteStatus,
  type InviteToken,
  roleOf,
  type UserId,
} from '@dnd/domain';
import { InviteNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadInvite } from './loadInvite';

export interface InvitePreview {
  readonly campaignName: string;
  readonly edition: Edition;
  readonly role: AssignableRole;
  readonly status: InviteStatus;
  readonly alreadyMember: boolean;
}

/** Was jemand mit dem Einladungslink sehen darf – auch ohne Mitglied zu sein. */
export class PreviewInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly token: InviteToken; readonly viewerId: UserId | null }): Promise<InvitePreview> {
    return this.deps.unitOfWork.run(async ({ campaigns, invites }) => {
      const invite = await loadInvite(invites, input.token);
      const campaign = await campaigns.findById(invite.campaignId);
      if (campaign === null) {
        throw new InviteNotFoundError();
      }
      return {
        campaignName: campaign.name,
        edition: campaign.edition,
        role: invite.role,
        status: inviteStatus(invite, this.deps.clock.now()),
        alreadyMember: input.viewerId !== null && roleOf(campaign, input.viewerId) !== undefined,
      };
    });
  }
}
