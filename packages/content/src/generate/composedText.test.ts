import { describe, expect, it } from 'vitest';
import { composedText } from './composedText';

const DECOMPOSED = 'Einflüsterung';

describe('composedText', () => {
  it('Given einen zerlegten Umlaut im Namen, Then ist er danach zusammengesetzt', () => {
    expect(JSON.stringify({ name: DECOMPOSED }, composedText)).toBe('{"name":"Einflüsterung"}');
  });

  it('Given einen Slug aus zerlegtem Text, Then bleibt er gleich', () => {
    expect(JSON.stringify({ slug: 'einflusterung' }, composedText)).toBe('{"slug":"einflusterung"}');
  });
});
