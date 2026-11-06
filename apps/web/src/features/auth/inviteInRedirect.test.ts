import { describe, expect, it } from 'vitest';
import { inviteInRedirect, registrationInviteToken } from './inviteInRedirect';

describe('inviteInRedirect', () => {
  it('Given ein Rücksprung zum Einladungslink, When er gelesen wird, Then liefert er dessen Token', () => {
    const token = inviteInRedirect('/invite/abc-123');

    expect(token).toBe('abc-123');
  });

  it.each([undefined, null, '', '/campaigns', '/invite/', '/invite/abc/weiter', 'https://evil.example/invite/abc'])(
    'Given ein anderes Ziel (%s), When es gelesen wird, Then gibt es keine Einladung',
    (next) => {
      const token = inviteInRedirect(next);

      expect(token).toBeNull();
    },
  );
});

describe('registrationInviteToken', () => {
  it('Given ein Token aus dem Link, When es gelesen wird, Then liefert es dieses Token', () => {
    const token = registrationInviteToken('abc-123');

    expect(token).toBe('abc-123');
  });

  it.each([undefined, null, '', 42, ['abc-123']])(
    'Given kein Token (%s), When es gelesen wird, Then gibt es keinen Registrierungslink',
    (invite) => {
      const token = registrationInviteToken(invite);

      expect(token).toBeNull();
    },
  );
});
