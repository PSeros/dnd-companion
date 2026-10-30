import { describe, expect, it } from 'vitest';
import { boldOptionsOf } from './boldOptions';

describe('boldOptionsOf', () => {
  it('Given einen Kampfstil-Text, When er geteilt wird, Then stehen Einleitung und Optionen getrennt', () => {
    const text = 'Wähle eine Option.\n\n**Bogenschießen**\n\n+2 mit Fernkampfwaffen.\n\n**Verteidigung**\n\n+1 RK.';

    const result = boldOptionsOf(text);

    expect(result).toEqual({
      intro: 'Wähle eine Option.',
      options: [
        { name: 'Bogenschießen', description: '+2 mit Fernkampfwaffen.' },
        { name: 'Verteidigung', description: '+1 RK.' },
      ],
    });
  });
});
