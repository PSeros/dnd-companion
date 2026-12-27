import type { CampaignInvite, InviteToken } from '@dnd/domain';
import { InviteNotFoundError } from '../errors';
import type { ReadRepositories } from '../ports/unitOfWork';

export async function loadInvite(invites: ReadRepositories['invites'], token: InviteToken): Promise<CampaignInvite> {
  const invite = await invites.findByToken(token);
  if (invite === null) {
    throw new InviteNotFoundError();
  }
  return invite;
}
