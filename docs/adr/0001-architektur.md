# ADR 0001 – Grundarchitektur

- **Status:** angenommen; Realtime und Deployment ergänzt durch [ADR 0002](0002-betrieb.md)
- **Datum:** 2026-10-27

## Kontext

Die Gruppe ersetzt einen Obsidian-Vault (Markdown, Dataview, Initiative Tracker, Fantasy Statblocks) durch eine
selbst gehostete Multi-User-App. Anforderungen:

- Regelversionen 5e 2014 und 2024 pro Abenteuer
- SL-Rolle mit geheimen Inhalten
- Live-Synchronisation im Kampf
- Deutsch und metrisch
- Hosting auf Proxmox (LXC oder VM)

Die Engineering-Grundlage ist _Clean Code, 2. Auflage_.

## Entscheidung

| Thema      | Wahl                                                                                | Begründung                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router) Fullstack                                                   | Eine Sprache und ein Deployment; RSC für schnelle Lesezugriffe, Server Actions als Controller              |
| Sprache    | TypeScript 6 strict                                                                 | TypeScript 7 (nativ) wird von typescript-eslint noch nicht unterstützt                                     |
| Datenbank  | PostgreSQL 18 + Drizzle ORM                                                         | Relationale Daten plus JSONB für flexible Charakterdaten; Volltextsuche (`german`) und `pg_trgm` eingebaut |
| Auth       | Better-Auth hinter einem eigenen `AuthService`-Port                                 | Self-hosted, keine externe Abhängigkeit                                                                    |
| Realtime   | Server-Sent Events hinter dem Port `EventPublisher`                                 | Läuft ohne Custom Server in Next.js; zuerst in-memory, später Postgres LISTEN/NOTIFY                       |
| UI         | Tailwind 4 + shadcn/ui (Radix)                                                      | HoverCard/Popover für Regel-Tooltips; zugängliche Primitives                                               |
| i18n       | next-intl, nur `de`                                                                 | Deutsch jetzt, Englisch später ohne Umbau möglich                                                          |
| Struktur   | pnpm-Workspace: `domain` ← `application` ← `apps/web`, dazu `content` und `testing` | Die Dependency Rule wird physisch über Pakete und per dependency-cruiser durchgesetzt                      |
| Tests      | Vitest (Domain/Use Cases/Presenter), Playwright (Akzeptanz, Desktop und Mobil)      | Die Testpyramide aus Kap. 14–16                                                                            |
| Deployment | Multi-stage Dockerfile (Next standalone) + compose (App + Postgres)                 | Läuft mit Docker und Podman, im LXC (nesting=1) oder in einer VM                                           |

## Konsequenzen

- Domain-Code ist ohne Datenbank und Framework in Millisekunden testbar und kann auch im Client laufen, etwa für
  Vorschauen von Modifikatoren.
- Next.js-Spezifika (Server Actions, RSC) bleiben im äußersten Ring. Ein Framework-Wechsel betrifft nur `apps/web`.
- Das Verdrahten im Composition Root kostet etwas Boilerplate. Das ist bewusst in Kauf genommen.
- Realtime per SSE ist unidirektional. Kommandos laufen über Server Actions, was für den Spieltisch reicht.
