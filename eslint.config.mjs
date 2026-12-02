import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const TEST_FILES = ['**/*.test.ts', '**/*.test.tsx', 'e2e/**'];

/** Leitplanken aus docs/guidelines.md, die sich automatisch prüfen lassen. */
const cleanCodeRules = {
  '@typescript-eslint/max-params': ['error', { max: 3 }],
  'max-depth': ['error', 3],
  'max-lines': ['error', { max: 500, skipBlankLines: true, skipComments: true }],
  complexity: ['error', 10],
  'no-warning-comments': ['error', { terms: ['todo', 'fixme', 'xxx'], location: 'start' }],
  'no-else-return': 'error',
  '@typescript-eslint/naming-convention': [
    'error',
    { selector: 'interface', format: ['PascalCase'], custom: { regex: '^I[A-Z]', match: false } },
    { selector: 'typeLike', format: ['PascalCase'] },
  ],
  '@typescript-eslint/consistent-type-imports': 'error',
  '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
};

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/.next/**',
      '**/next-env.d.ts',
      '**/coverage/**',
      'playwright-report/**',
      'test-results/**',
      'apps/web/drizzle/**',
      'packages/content/src/generated/**',
      'Additional_material_ToBeDeletetLater/**',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node } },
    rules: cleanCodeRules,
  },
  {
    files: ['**/*.ts'],
    ignores: TEST_FILES,
    rules: {
      'max-lines-per-function': ['error', { max: 30, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    files: TEST_FILES,
    rules: { 'max-lines': 'off', 'max-lines-per-function': 'off' },
  },
  ...nextVitals.map((config) => ({ ...config, files: ['apps/web/**/*.{ts,tsx,js,jsx,mjs}'] })),
  {
    files: ['apps/web/**'],
    settings: { next: { rootDir: 'apps/web' } },
  },
  {
    files: ['apps/web/src/**'],
    ignores: ['apps/web/src/components/link/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'next/link',
              message: 'Link aus @/components/link/Link nehmen: Er lädt nicht vor.',
            },
          ],
        },
      ],
    },
  },
);
