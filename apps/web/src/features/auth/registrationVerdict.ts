import 'server-only';
import type { RegistrationVerdict } from '@dnd/application';
import { asInviteToken } from '@dnd/domain';
import { serverContainer } from '@/server/compositionRoot';
import { inviteInRedirect, registrationInviteToken } from './inviteInRedirect';

/**
 * Ob hier ein Konto entstehen darf; die Einladung zu einem Abenteuer steckt im Rücksprungziel
 * (`?next=/invite/<token>`), der Registrierungslink in `?invite=<token>`.
 */
export function registrationVerdict(link: {
  readonly next: unknown;
  readonly invite: unknown;
}): Promise<RegistrationVerdict> {
  const token = inviteInRedirect(link.next);
  return serverContainer().useCases.registration.check({
    invite: token === null ? null : asInviteToken(token),
    registrationInvite: registrationInviteToken(link.invite),
  });
}
