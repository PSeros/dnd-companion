# CLAUDE.md

Companion-App für 5e-Runden (auf Vercel, mit Docker oder nativ im LXC): Charaktere, Live-Kampf, Kompendium mit Tooltips, Wiki, Sessions und
Notizen. Die UI ist deutsch, der Code englisch (siehe `docs/glossary.md`).

## Befehle

```bash
corepack pnpm install         # pnpm über corepack (packageManager in package.json)
pnpm dev                      # Postgres bei Bedarf starten, dann Next.js-Dev-Server (braucht apps/web/.env.local)
pnpm check                    # format:check + lint + lint:deps + typecheck + test  → muss vor jedem Commit grün sein
pnpm test                     # Vitest (alle Projekte), pnpm test:watch für TDD
pnpm e2e                      # Playwright gegen den Production-Build, Ports 3100/3101, eigene DB companion_e2e (jeder Start leert sie)
pnpm content:extract <pdf> <md> # SRD-PDF → strukturierter Text (braucht poppler pdftohtml)
pnpm content:generate         # Datenmodule aus packages/content/sources neu erzeugen
pnpm content:check <ordner>   # Inhaltspakete prüfen (docs/content-packs.md)
pnpm content:push <ordner>    # Inhaltspakete prüfen und in die Datenbank aus DATABASE_URL laden
pnpm db:up / db:down          # Postgres per compose (erkennt Docker/Podman, CONTAINER_ENGINE erzwingt eines)
pnpm db:generate / db:migrate # Drizzle-Migrationen
```

## Architektur (Dependency Rule, von dependency-cruiser erzwungen)

- `packages/domain`: reine D&D-Regeln, **keine** Abhängigkeiten, TDD.
- `packages/application`: Use Cases und Ports (Interfaces), hängt nur von domain ab.
- `packages/content`: SRD-Quellen (`sources/`, nur per `content:extract` neu erzeugen) und Parser; die
  generierten Module in `src/generated` nie von Hand bearbeiten.
- `packages/testing`: Fakes und Builder, **nur in Tests** importieren.
- `apps/web` (Next.js 16, App Router), der äußerste Ring:
  - `src/app` enthält Routen, nur Komposition.
  - `src/features/<feature>` enthält humble Komponenten, Presenter und `actions.ts` (Server Actions als dünne
    Controller).
  - `src/infrastructure` enthält Adapter (Drizzle, Auth, Realtime).
  - `src/server/compositionRoot.ts` ist die **einzige** Stelle, an der Adapter erzeugt werden. UI-Code importiert
    nie aus `infrastructure/`.

## Stolpersteine

- `pnpm dlx shadcn@4.22.0 add …` (in apps/web) installiert fälschlich das npm-Paket `cn` und importiert daraus.
  Danach immer: `pnpm remove cn` und `sed -i 's|from "cn"|from "@/lib/utils"|' src/components/ui/*.tsx`.
- Tabellen, die der PDF-Extraktor nicht sauber zerlegt, werden kuratiert (`src/srd51/curatedTables.ts`,
  `src/srd521/curatedTables.ts`), nicht im Quelltext geflickt.
- Next.js lädt Servercode in mehreren Modul-Instanzen: nie eigene Klassen/Container auf `globalThis` cachen
  (instanceof bricht), nur den Postgres-Pool.
- Alles muss auch auf Vercel laufen (docs/adr/0002-betrieb.md): kein Schreiben ins Dateisystem, kein Zustand im
  Speicher einer Instanz, Anfragen ≤ 4,5 MB, Funktionen ≤ 300 s. Laufzeitvariablen erst im Request lesen, nie beim
  Build (`currentUser()` ruft deshalb zuerst `connection()`).

## Regeln (Details: docs/guidelines.md)

- Funktionen klein halten, eine Abstraktionsebene, ≤ 3 Parameter, keine Flag-Parameter, Command-Query-Separation.
- Zeit und Zufall nur über die Ports `Clock` / `RandomSource`; die Domain ist rein über readonly-Daten.
- Fallunterscheidungen nach Regelversion (2014/2024) nur einmal in einer Factory (`rulesetFor`), danach Polymorphie.
- Über Grenzen gehen nur einfache Datenobjekte. Drizzle-Rows verlassen den Adapter nie, Eingaben werden mit zod
  validiert.
- TP und Ressourcen als Delta-Kommandos ändern; geteilte Daten mit `version` (optimistisches Locking).
- SL-Geheimnisse (`> [!sl]`-Blöcke) und private Beiträge **serverseitig** filtern, niemals erst im Client.
- Tests: Given-When-Then, ein Act pro Test, Erwartungswerte als Literale. Akzeptanztests in `e2e/` sind die
  Definition of Done.
- Keine committeten TODO-Kommentare, kein auskommentierter Code. Kommentare erklären nur das _Warum_.
- Keine Inhalte aus PHB/DMG/MM bündeln. Im Repo gibt es nur SRD (CC-BY-4.0); Buchinhalte kommen als Inhaltspaket
  (eigenes privates Repo, `pnpm content:push`) oder als Homebrew in die Instanz.
- Der Ordner `Additional_material_ToBeDeletetLater/` ist Arbeitsmaterial: nicht einchecken, nicht referenzieren.

## Plan

Die Roadmap mit den Phasen 0–6 steht in `docs/adr/0001-architektur.md` und `docs/roadmap.md`, der Betrieb in
`docs/adr/0002-betrieb.md` und `docs/deployment.md`.
