import { describe, expect, it } from 'vitest';
import { safeRedirectPath } from './safeRedirectPath';

describe('safeRedirectPath', () => {
  it.each(['/campaigns', '/invite/abc-123', '/campaigns/1/settings?tab=invites'])(
    'übernimmt interne Pfade: %s',
    (path) => {
      expect(safeRedirectPath(path)).toBe(path);
    },
  );

  it.each([undefined, null, '', 'https://evil.example', '//evil.example', '/\\evil.example', 'campaigns'])(
    'fällt bei fremden oder ungültigen Zielen auf /campaigns zurück: %s',
    (candidate) => {
      expect(safeRedirectPath(candidate)).toBe('/campaigns');
    },
  );
});
