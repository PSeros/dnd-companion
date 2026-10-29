import { describe, expect, it } from 'vitest';
import { inviteInRedirect } from './inviteInRedirect';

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
