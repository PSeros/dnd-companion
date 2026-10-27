# Coding-Guidelines

Grundlage ist _Clean Code, 2. Auflage_ (Robert C. Martin, mitp 2026), übertragen auf einen TypeScript-Fullstack mit
Next.js. Kapitelangaben in eckigen Klammern. Was sich automatisch prüfen lässt, prüfen ESLint
(`eslint.config.mjs`) und dependency-cruiser (`.dependency-cruiser.cjs`). Alles andere ist Aufgabe des Reviews.

## Prozess

1. **Make it work, then make it right.** Eine Aufgabe ist erst fertig, wenn sie aufgeräumt ist. Refactoring
   passiert in Schritten von 5 Sekunden bis 2 Minuten auf grünen Tests; bei Rot wird zurückgesetzt. [9.1]
2. **Testdisziplin:**
   - **TDD** gilt für `packages/domain` und `packages/application` (die drei Gesetze: kein Produktionscode ohne
     roten Test; nur so viel Test, dass er scheitert; nur so viel Code, dass er besteht).
   - **Small Bundles** gilt für UI: Code und Tests im Minutentakt, zusammen eingecheckt. [14]
3. **Pfadfinderregel:** Jeder Commit hinterlässt den angefassten Code etwas sauberer. [1.6]
4. **Integration:** mehrmals täglich, kurzlebige Branches, Unfertiges hinter Feature-Toggles. Eine rote CI hat
   Vorrang vor allem anderen. [31]
5. **Schneller Feedback-Loop:** Build plus Unit-Tests dauern höchstens 2 Minuten. Domain-Tests berühren nie
   Datenbank, Netzwerk oder Login. [33.1, 15.2]

## Namen und Formatierung

6. **Ein Formatter für alle:** Prettier mit Zeilen ≤ 120 Zeichen. Dateien haben typischerweise ≤ 200 Zeilen,
   maximal 500. [6]
7. **Namen folgen dem Scope:** kurze lokale Variablen, kurze allgemeine Namen für viel genutzte Exporte, lange
   beschreibende Namen für private Helfer. **Ein Wort pro Konzept** laut [Glossar](glossary.md), also immer
   `hitPoints` und nie gemischt mit `hp`/`health`. [4]
8. **Kein `I`-Präfix, keine Hungarian Notation:** Das Interface heißt `CharacterRepository`, die
   Implementierungen `DrizzleCharacterRepository` und `InMemoryCharacterRepository`. Keine `*Manager`, `*Data`,
   `*Info`. [4.1.7]
9. **Domänentypen statt Primitives:** `AbilityScore`, `DiceExpression`, Branded IDs. [4.1.14]
10. **Zeitungsprinzip:** oben die exportierte Funktion, darunter die Helfer in Aufrufreihenfolge. Ein Konzept pro
    Datei. [6.2.5, 11]

## Funktionen

11. **Eine Aufgabe, eine Abstraktionsebene, Stepdown-Regel.** Die Zielgröße sind wenige Zeilen; ab etwa 20 Zeilen
    wird geteilt (ESLint-Netz: 30). Einrückung höchstens 2–3 Ebenen. Zurück-inlinen, wenn Extraktion nur
    Verflechtung erzeugt. [7, 10]
12. **Höchstens 3 Parameter**, darüber ein typisiertes Options-Objekt. **Keine Flag-Parameter**
    (`rollWithAdvantage()` statt `roll(d20, true)`), keine Output-Parameter. [8.1]
13. **Command-Query-Separation:** `applyDamage()` verändert, `isUnconscious()` fragt. [8.2]
14. **Seiteneffekte an den Rand:**
    - Domain-Funktionen sind rein über `readonly`-Daten.
    - Zeit und Zufall kommen über die Ports `Clock` und `RandomSource`.
    - Paarige Effekte (subscribe/unsubscribe) sind gekapselt; `useEffect` gibt immer ein Cleanup zurück. [8.5]
15. **Nur essenzielle Duplikation entfernen.** Was ähnlich aussieht, aber verschiedenen Akteuren dient (SL-Ansicht
    und Spieleransicht), bleibt getrennt. [8.4.4, 19.1]
16. **Ein Switch pro Typ, an einer Stelle:**
    - Fallunterscheidungen nach Regelversion oder Effektart stehen einmal in einer Factory
      (`rulesetFor(edition)`), danach wirkt Polymorphie.
    - Regeltabellen (Übungsbonus, Zauberplätze) sind Daten.
    - Ein exhaustiver `switch` über eine Discriminated Union ist ok, wenn _Operationen_ hinzukommen und nicht
      Typen. [7.3, 12.6]

## Fehler und Kommentare

17. **Fehler:**
    - Modulspezifische Error-Klassen (`InvalidAbilityScoreError`) statt Fehlercodes; kein globales Error-Enum.
    - try/catch steht in einer eigenen Funktion.
    - Die Übersetzung in HTTP- oder UI-Fehler passiert im Adapter. [8.3]
18. **Kommentare erklären das _Warum_,** warnen oder dokumentieren exportierte Package-APIs (TSDoc). Kein
    auskommentierter Code. **Keine committeten TODOs**, die gehören in den Issue-Tracker (ESLint prüft das). [5]

## Objekte, Daten und Klassen

19. **Objekt oder Datenstruktur, nie beides.** DTOs, View-Models und DB-Rows sind reine readonly-Typen.
    Domänenlogik steckt in reinen Funktionen oder gekapselten Objekten, nicht hinter Getter/Setter-Hybriden. [12]
20. **Law of Demeter**, besonders in Komponenten: keine `a.b.c.d`-Ketten. Ein Presenter liefert genau das, was die
    View braucht. [12.4]
21. **Services orchestrieren _oder_ implementieren**, nie beides. Getrennt wird nach Akteuren (SRP):
    Regel-Engine, Persistenz, Export und Realtime sind eigene Module. [13.3, 19.1]

## Architektur

22. **Dependency Rule:** `apps/web → @dnd/application → @dnd/domain`. Die Domain importiert kein React, Next,
    Drizzle oder zod. Es gibt keine Zyklen. dependency-cruiser bricht die CI ab, wenn eine Regel verletzt
    ist. [20.4, 27.1]
23. **Ports gehören nach innen, Adapter nach außen:** `CharacterRepository` ist in `application` deklariert und in
    `apps/web/src/infrastructure` implementiert. SQL gibt es nur in Adaptern. [19.5, 25]
24. **Über Grenzen gehen nur einfache Daten.** Server Actions validieren mit zod und reichen einfache
    Eingabeobjekte an Use Cases weiter. Drizzle-Rows verlassen den Repository-Adapter nie. [27.1.7]
25. **Humble Object:** Komponenten rendern nur View-Models. Formatierung, Flags (`canCastSpell`) und
    Disabled-Zustände berechnet ein Presenter, der ohne DOM getestet wird. [14.5.9, 27.2]
26. **Composition Root:** Konkrete Adapter werden nur in `apps/web/src/server/compositionRoot.ts` erzeugt.
    Routen, Features und Komponenten greifen nie direkt auf `infrastructure/` zu. [7.3, 19.5]
27. **Fremdbibliotheken hinter eigenen Adaptern** (Auth, Realtime, PDF, SRD-Quellen). Die Schnittstelle richtet
    sich nach unseren Bedürfnissen, nicht nach denen der Bibliothek. Learning Tests halten Upgrades sicher. [26]
28. **Nebenläufigkeit isolieren:**
    - TP und Ressourcen ändern sich als Delta-Kommandos.
    - Gemeinsam bearbeitete Daten tragen eine `version`-Spalte (optimistisches Locking).
    - Die Zugreihenfolge serialisiert der SL. [22]

## Tests

29. **F.I.R.S.T.:** schnell, isoliert, wiederholbar, selbstvalidierend, rechtzeitig. Pro Test ein _Act_; mehrere
    Asserts sind ok, wenn sie einen logischen Sachverhalt prüfen. Struktur: Given-When-Then. [15]
30. **Tests entkoppeln:**
    - Builder und Fakes aus `@dnd/testing` bilden die Test-DSL, sodass eine Signaturänderung nur den Builder
      trifft.
    - Getestet wird über öffentliche APIs.
    - Erwartungswerte werden nie mit Produktionscode berechnet, sondern stehen als Literale im Test. [15.3, 9.2]
31. **Pyramide:**
    - Vitest für Domain und Use Cases (die Masse, Millisekunden).
    - Presenter-Tests für die UI.
    - Playwright-Akzeptanztests (Given-When-Then) pro User-Story als Definition of Done. [14–16]
32. **Coverage ist ein Trend, kein Gate.** Gelegentlich läuft Mutation Testing (StrykerJS). [21.3.3, 32]

## Haltung

33. **YAGNI:** Vor jedem Erweiterungspunkt fragen: „Was, wenn wir es nie brauchen?“ Mit guten Tests ist
    Nachrüsten billig. [18.1]
34. **Arbeit mit KI:**
    - Kleine Module mit Szenarien als Spezifikation anfordern.
    - Generierte Tests gegen die Szenarien prüfen, bevor man dem Code vertraut.
    - Änderungen, die die Dependency-Richtung brechen oder Policy und Details vermischen, werden abgelehnt.
      [13.4, 17]

## Grenzwerte auf einen Blick

| Bereich                   | Richtwert                       | Automatisch geprüft                  |
| ------------------------- | ------------------------------- | ------------------------------------ |
| Funktionslänge            | wenige Zeilen, Team-Maximum ~20 | ESLint ab 30 (nur `.ts`, ohne Tests) |
| Parameter                 | ≤ 3                             | ESLint                               |
| Verschachtelung           | ≤ 2 Ebenen                      | ESLint ab 4                          |
| Zyklomatische Komplexität | –                               | ESLint ab 11                         |
| Datei                     | ~200 Zeilen                     | ESLint ab 500                        |
| Zeile                     | ≤ 120 Zeichen                   | Prettier                             |
| Refactoring-Schritt       | 5 s – 2 min                     | –                                    |
| Build + Unit-Tests        | ≤ 2 min                         | CI                                   |
