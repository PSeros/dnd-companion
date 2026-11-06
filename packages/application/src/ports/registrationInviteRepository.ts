import type { InviteToken, RegistrationInvite } from '@dnd/domain';

export interface RegistrationInviteRepository {
  findByToken(token: InviteToken): Promise<RegistrationInvite | null>;
  findAll(): Promise<readonly RegistrationInvite[]>;
  save(invite: RegistrationInvite): Promise<void>;
}
