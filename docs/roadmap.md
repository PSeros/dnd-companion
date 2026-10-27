# Roadmap

Jede Phase endet mit grünem `pnpm check`, grünen E2E-Tests und einem `compose up`-Smoke-Test.

| Phase                         | Inhalt                                                                                                                                                                            | Status |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 0 – Fundament                 | Workspace, Tooling (ESLint, dependency-cruiser, Vitest, Playwright), Next.js, Docker/compose, CI, Guidelines, Glossar, SRD-Quellen gesichert                                      | ✅     |
| 1 – Konten & Abenteuer        | Better-Auth (Registrieren/Login/Logout), Abenteuer anlegen (Regelversion), Einladungslinks, Rollen, App-Shell, Dashboard-Skelett (Ctrl+K-Suche → Phase 2, sobald es Inhalte gibt) | ✅     |
| 2 – Regel-Engine & Kompendium | Domain-Module per TDD, SRD-5.1-DE-Parser und Seed, Katalogseiten Zauber/Fähigkeiten mit Suche und Filter, `RuleTooltip`, Homebrew-Editor; 2b: SRD 5.2.1 DE                        |        |
| 3 – Charaktere                | Builder-Wizard inkl. freiem Modus, Charakterbogen, Inventar, Zauberverwaltung, Ressourcen, Level-up, Zuweisung zum Abenteuer                                                      |        |
| 4 – Kampf & Live              | Kampfansicht, Ereignis-Log und Rückgängig, Rasten, Konzentration, Todesrettungswürfe, SSE, SL-Initiative-Tracker, Würfler                                                         |        |
| 5 – Wiki, Sessions, Notizen   | Markdown-Editor (CodeMirror 6), Wikilinks und Backlinks, Geheimblöcke, Sichtbarkeiten, Session-Log, Notizen                                                                       |        |
| 6 – Import & Extras           | Obsidian-Vault-Import, Export, Questlog, Gruppenkasse, Kalender, Karten, PWA, PDF-Export                                                                                          |        |
