/**
 * Erzwingt die Dependency Rule (Clean Architecture): Abhängigkeiten zeigen nur nach innen.
 *   apps/web  →  @dnd/application  →  @dnd/domain
 * Tests dürfen zusätzlich Test-Werkzeuge (vitest, @dnd/testing) importieren.
 */
const TESTS = '\\.test\\.tsx?$';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Zyklen zwischen Modulen machen Komponenten untrennbar (ADP, Kap. 20).',
      from: {},
      to: { circular: true },
    },
    {
      name: 'domain-is-pure',
      severity: 'error',
      comment: 'Die Domain kennt weder Frameworks noch Infrastruktur noch andere Pakete.',
      from: { path: '^packages/domain/src', pathNot: TESTS },
      to: { pathNot: '^packages/domain/src' },
    },
    {
      name: 'application-depends-only-on-domain',
      severity: 'error',
      comment: 'Use Cases hängen nur von der Domain und ihren eigenen Ports ab.',
      from: { path: '^packages/application/src', pathNot: TESTS },
      to: { pathNot: '^packages/(application|domain)/src' },
    },
    {
      name: 'content-depends-only-on-domain',
      severity: 'error',
      comment: 'Parser übersetzen Quellen in Domain-Typen; Node-Kernmodule (fs, path) sind erlaubt.',
      from: { path: '^packages/content/src', pathNot: TESTS },
      to: { pathNot: '^packages/(content|domain)/src', dependencyTypesNot: ['core'] },
    },
    {
      name: 'testing-is-test-only',
      severity: 'error',
      comment: '@dnd/testing (Fakes, Builder) darf nur von Tests importiert werden.',
      from: { pathNot: [TESTS, '^packages/testing/src'] },
      to: { path: '^packages/testing/src' },
    },
    {
      name: 'ui-uses-composition-root',
      severity: 'error',
      comment: 'Routen, Features und UI-Komponenten greifen nur über src/server auf Infrastruktur zu.',
      from: { path: '^apps/web/src/(app|features|components)' },
      to: { path: '^apps/web/src/infrastructure' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)(\\.next|node_modules|coverage|drizzle)/' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.depcruise.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
      extensions: ['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json'],
    },
    reporterOptions: { text: { highlightFocused: true } },
  },
};
