import type { CampaignInvite, InviteToken } from '@dnd/domain';
import { InviteNotFoundError } from '../errors';
import type { InviteRepository } from '../ports/inviteRepository';

export async function loadInvite(invites: InviteRepository, token: InviteToken): Promise<CampaignInvite> {
  const invite = await invites.findByToken(token);
  if (invite === null) {
    throw new InviteNotFoundError();
  }
  return invite;
}
