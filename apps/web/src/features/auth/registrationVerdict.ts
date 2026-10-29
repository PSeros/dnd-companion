import 'server-only';
import type { RegistrationVerdict } from '@dnd/application';
import { asInviteToken } from '@dnd/domain';
import { serverContainer } from '@/server/compositionRoot';
import { inviteInRedirect } from './inviteInRedirect';

/** Ob hier ein Konto entstehen darf; die Einladung steckt im Rücksprungziel (`?next=/invite/<token>`). */
export function registrationVerdict(next: unknown): Promise<RegistrationVerdict> {
  const token = inviteInRedirect(next);
  return serverContainer().useCases.registration.check({ invite: token === null ? null : asInviteToken(token) });
}
