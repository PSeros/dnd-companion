# CLAUDE.md

Selbst gehostete Companion-App für 5e-Runden: Charaktere, Live-Kampf, Kompendium mit Tooltips, Wiki, Sessions und
Notizen. Die UI ist deutsch, der Code englisch (siehe `docs/glossary.md`).

## Befehle

```bash
corepack pnpm install         # pnpm über corepack (packageManager in package.json)
pnpm dev                      # Next.js-Dev-Server (apps/web), braucht DATABASE_URL in apps/web/.env.local
pnpm check                    # format:check + lint + lint:deps + typecheck + test  → muss vor jedem Commit grün sein
pnpm test                     # Vitest (alle Projekte), pnpm test:watch für TDD
pnpm e2e                      # Playwright (startet den Dev-Server selbst, Port 3100)
pnpm db:up                    # Postgres per compose (CONTAINER_ENGINE=podman für Podman)
pnpm db:generate / db:migrate # Drizzle-Migrationen
```

## Architektur (Dependency Rule, von dependency-cruiser erzwungen)

- `packages/domain`: reine D&D-Regeln, **keine** Abhängigkeiten, TDD.
- `packages/application`: Use Cases und Ports (Interfaces), hängt nur von domain ab.
- `packages/content`: SRD-Quellen (`sources/`, unverändert lassen) und Parser.
- `packages/testing`: Fakes und Builder, **nur in Tests** importieren.
- `apps/web` (Next.js 16, App Router), der äußerste Ring:
  - `src/app` enthält Routen, nur Komposition.
  - `src/features/<feature>` enthält humble Komponenten, Presenter und `actions.ts` (Server Actions als dünne
    Controller).
  - `src/infrastructure` enthält Adapter (Drizzle, Auth, Realtime).
  - `src/server/compositionRoot.ts` ist die **einzige** Stelle, an der Adapter erzeugt werden. UI-Code importiert
    nie aus `infrastructure/`.

## Regeln (Details: docs/guidelines.md)

- Funktionen klein halten, eine Abstraktionsebene, ≤ 3 Parameter, keine Flag-Parameter, Command-Query-Separation.
- Zeit und Zufall nur über die Ports `Clock` / `RandomSource`; die Domain ist rein über readonly-Daten.
- Fallunterscheidungen nach Regelversion (2014/2024) nur einmal in einer Factory (`rulesetFor`), danach Polymorphie.
- Über Grenzen gehen nur einfache Datenobjekte. Drizzle-Rows verlassen den Adapter nie, Eingaben werden mit zod
  validiert.
- TP und Ressourcen als Delta-Kommandos ändern; geteilte Daten mit `version` (optimistisches Locking).
- SL-Geheimnisse (`gm_only`, `> [!sl]`-Blöcke) **serverseitig** filtern, niemals erst im Client.
- Tests: Given-When-Then, ein Act pro Test, Erwartungswerte als Literale. Akzeptanztests in `e2e/` sind die
  Definition of Done.
- Keine committeten TODO-Kommentare, kein auskommentierter Code. Kommentare erklären nur das _Warum_.
- Keine Inhalte aus PHB/DMG/MM bündeln. Global gibt es nur SRD (CC-BY-4.0); alles andere ist privates Homebrew.
- Der Ordner `Additional_material_ToBeDeletetLater/` ist Arbeitsmaterial: nicht einchecken, nicht referenzieren.

## Plan

Die Roadmap mit den Phasen 0–6 steht in `docs/adr/0001-architektur.md` und `docs/roadmap.md`.
