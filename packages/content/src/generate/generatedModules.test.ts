import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { generatedModules } from './generatedModules';

describe('generierte Datenmodule', () => {
  it.each(generatedModules().map((module) => [module.path, module.source]))(
    '%s ist aktuell (sonst `pnpm content:generate` ausführen)',
    (path, expected) => {
      const actual = readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
      expect(actual === expected).toBe(true);
    },
  );
});
