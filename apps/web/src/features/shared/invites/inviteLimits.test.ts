import { describe, expect, it } from 'vitest';
import { parseInviteLimits } from './inviteLimits';

function formWith(fields: Readonly<Record<string, string>>): FormData {
  const formData = new FormData();
  Object.entries(fields).forEach(([name, value]) => formData.set(name, value));
  return formData;
}

describe('Grenzen einer Einladung', () => {
  it('Given sieben Tage und eine Person, When das Formular gelesen wird, Then stehen sie als Zahlen da', () => {
    const form = formWith({ validity: '7', maxUses: '1' });

    const limits = parseInviteLimits(form);

    expect(limits).toEqual({ validForDays: 7, maxUses: 1 });
  });

  it('Given unbegrenzt, When das Formular gelesen wird, Then gibt es keine Grenzen', () => {
    const form = formWith({ validity: 'never', maxUses: 'unlimited' });

    const limits = parseInviteLimits(form);

    expect(limits).toEqual({ validForDays: null, maxUses: null });
  });

  it('Given ein erfundener Wert, When das Formular gelesen wird, Then ist es ungültig', () => {
    const form = formWith({ validity: '9999', maxUses: '1' });

    const limits = parseInviteLimits(form);

    expect(limits).toBeNull();
  });
});
