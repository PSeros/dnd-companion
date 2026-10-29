# Glossar (Ubiquitous Language)

Die UI ist deutsch, der Code englisch. Für jedes Konzept gibt es **genau einen** Begriff pro Sprache [Clean Code 4.1].
Neue Begriffe kommen zuerst hierher und dann in den Code.

## Organisation

| UI (Deutsch)                     | Code (Englisch)          | Bemerkung                                                                   |
| -------------------------------- | ------------------------ | --------------------------------------------------------------------------- |
| Abenteuer                        | `Campaign`               | Die Runde mit Mitgliedern, Wiki, Sessions. Regelversion fest pro Abenteuer. |
| Spielleitung (SL)                | `GameMaster`, Rolle `gm` | Rollenname „Spielleitung“, Kurzform „SL“                                    |
| Co-Spielleitung                  | Rolle `co_gm`            |                                                                             |
| Spieler:in                       | Rolle `player`           |                                                                             |
| Zuschauer:in                     | Rolle `spectator`        | nur lesend                                                                  |
| Mitglied                         | `CampaignMember`         |                                                                             |
| Einladung                        | `CampaignInvite`         | Link mit Rolle, Ablauf, max. Nutzungen                                      |
| Session                          | `PlaySession`            | „Session“ allein ist im Code für Login-Sitzungen reserviert                 |
| Session-Beitrag                  | `SessionContribution`    |                                                                             |
| Rückblick („Was bisher geschah“) | `SessionRecap`           |                                                                             |
| Notiz                            | `Note`                   |                                                                             |
| Wiki-Seite                       | `WikiPage`               | Typen: NPC, Ort, Fraktion, Legende, Gottheit, Gegenstand, Sonstiges         |
| Fraktion / Gilde                 | `Faction`                |                                                                             |
| Ort                              | `Place`                  | Hierarchie über `parent`                                                    |
| Sichtbarkeit                     | `Visibility`             | `private`, `private_with_gm`, `gm_only`, `party`, `selected_users`          |
| Regelversion                     | `Edition`                | `2014`, `2024`                                                              |

## Charakter

| UI (Deutsch)                                                               | Code (Englisch)                                                               | Abkürzung UI                 |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------- |
| Charakter                                                                  | `Character`                                                                   |                              |
| Aufbau (Volk, Klassen, Hintergrund …)                                      | `CharacterBuild`                                                              |                              |
| Freier Modus (eigenes Volk, eigene Klasse …)                               | `BuildChoice` mit `source: 'custom'`                                          |                              |
| Punktekauf / Standardreihe / 4W6 würfeln / frei eintragen                  | `pointBuy` / `standardArray` / `rolled` / `manual` (`AbilityScoreMethod`)     |                              |
| Offener Punkt im Aufbau                                                    | `BuildProblem`                                                                |                              |
| Erhöhungen des Volkes frei verteilen (optionale Regel „Herkunft anpassen“) | `reassignedSpeciesIncreases`                                                  |                              |
| Spielstand (TP, Ressourcen, Effekte …)                                     | `CharacterState`                                                              |                              |
| Stufe                                                                      | `level`                                                                       |                              |
| Volk (2014) / Spezies (2024)                                               | `species`                                                                     |                              |
| Klasse / Unterklasse                                                       | `characterClass` / `subclass`                                                 |                              |
| Hintergrund                                                                | `background`                                                                  |                              |
| Attribut                                                                   | `Ability`                                                                     |                              |
| Stärke, Geschicklichkeit, Konstitution, Intelligenz, Weisheit, Charisma    | `strength`, `dexterity`, `constitution`, `intelligence`, `wisdom`, `charisma` | STÄ, GES, KON, INT, WEI, CHA |
| Attributswert                                                              | `abilityScore`                                                                |                              |
| Modifikator                                                                | `abilityModifier`                                                             | Mod                          |
| Übungsbonus                                                                | `proficiencyBonus`                                                            | ÜB                           |
| Rettungswurf                                                               | `savingThrow`                                                                 | RW                           |
| Fertigkeit                                                                 | `Skill`                                                                       |                              |
| Expertise                                                                  | `expertise`                                                                   |                              |
| Rüstungsklasse                                                             | `armorClass`                                                                  | RK                           |
| Trefferpunkte                                                              | `hitPoints`                                                                   | TP                           |
| Temporäre Trefferpunkte                                                    | `temporaryHitPoints`                                                          | temp. TP                     |
| Trefferwürfel                                                              | `hitDice`                                                                     | TW                           |
| Todesrettungswürfe                                                         | `deathSaves`                                                                  |                              |
| Bewegungsrate                                                              | `speed`                                                                       |                              |
| Initiative                                                                 | `initiative`                                                                  |                              |
| Inspiration / Heldenhafte Inspiration                                      | `inspiration`                                                                 |                              |
| Talent                                                                     | `Feat`                                                                        |                              |
| Merkmal (Klasse/Volk)                                                      | `Feature`                                                                     |                              |
| Ressource (Kampfrausch, Ki …)                                              | `Resource`                                                                    |                              |
| Kurze Rast / Lange Rast                                                    | `shortRest` / `longRest`                                                      |                              |
| Gegenstand                                                                 | `Item`                                                                        |                              |
| Einstimmung                                                                | `attunement`                                                                  |                              |
| Begleiter                                                                  | `Companion`                                                                   |                              |

## Zauber

| UI (Deutsch)                              | Code (Englisch)                          |
| ----------------------------------------- | ---------------------------------------- |
| Zauber                                    | `Spell`                                  |
| Zaubertrick                               | `cantrip`                                |
| Grad                                      | `spellLevel`                             |
| Zauberplatz                               | `spellSlot`                              |
| Paktmagie                                 | `pactMagic`                              |
| Schule                                    | `school`                                 |
| Zeitaufwand                               | `castingTime`                            |
| Reichweite                                | `range`                                  |
| Komponenten (V, G, M)                     | `components` (verbal, somatic, material) |
| Wirkungsdauer                             | `duration`                               |
| Konzentration                             | `concentration`                          |
| Ritual                                    | `ritual`                                 |
| Zauberrettungswurf-SG                     | `spellSaveDc`                            |
| Zauberwirkerstufe (für Zauberplätze)      | `casterLevel`                            |
| Zauberangriffsbonus                       | `spellAttackBonus`                       |
| bekannt / vorbereitet / immer vorbereitet | `known` / `prepared` / `alwaysPrepared`  |

## Kampf

| UI (Deutsch)                         | Code (Englisch)                             |
| ------------------------------------ | ------------------------------------------- |
| Kampf / Begegnung                    | `Encounter`                                 |
| Kampfteilnehmer                      | `Combatant`                                 |
| Runde / Zug                          | `round` / `turn`                            |
| Aktion / Bonusaktion / Reaktion      | `action` / `bonusAction` / `reaction`       |
| Zustand                              | `Condition`                                 |
| Effekt (Buff/Debuff)                 | `Effect`                                    |
| Schaden / Heilung                    | `damage` / `healing`                        |
| Schadensart                          | `DamageType`                                |
| Resistenz / Anfälligkeit / Immunität | `resistance` / `vulnerability` / `immunity` |
| Vorteil / Nachteil                   | `advantage` / `disadvantage`                |
| Schwierigkeitsgrad                   | `difficultyClass` (SG)                      |
| Würfelwurf                           | `DiceRoll`                                  |
| Würfelausdruck (`2W6+3`)             | `DiceExpression`                            |
| W20-Prüfung (Angriff, Attribut, RW)  | `D20Test`                                   |
| Effekt-Änderung (Bonus, Vorteil …)   | `EffectChange`                              |
| Regelwerk einer Regelversion         | `Ruleset` (`rulesetFor(edition)`)           |
| Rast-Zusammenfassung                 | `RestSummary`                               |

## Kompendium

| UI (Deutsch)                         | Code (Englisch)                      |
| ------------------------------------ | ------------------------------------ |
| Kompendium                           | `Compendium`                         |
| Kompendium-Eintrag                   | `ContentEntry`                       |
| Monster / Bestiarium                 | `Monster` / `bestiary`               |
| Schatzkammer (magische Gegenstände)  | `magic items`                        |
| Homebrew                             | `homebrew` (Quelle), `HomebrewEntry` |
| Fähigkeit (Merkmal, Talent …)        | `Feature`                            |
| Talentkategorie                      | `FeatCategory`                       |
| Gruppe (Unterklasse, Optionsliste …) | `Feature.origin`, Filter `origins`   |
| Volk/Spezies einer Fähigkeit         | `Feature.species`                    |
| Klasse (Eintrag mit Klassentabelle)  | `ClassDescription`                   |
| Hauptmerkmale einer Klasse           | Felder von `ClassDescription`        |
| Klassentabelle                       | `ClassTable`                         |
| Volk (2014) / Spezies (2024)         | `Species`                            |
| Unterart (Hochelf)                   | `Species` mit `parent`               |
| Attributswerterhöhung (Volk, 2014)   | `AbilityScoreIncrease`               |
| Hintergrund                          | `Background`                         |
| Herkunftstalent (Hintergrund, 2024)  | `Background.feat`                    |
| Größe (Klein, Mittelgroß …)          | `CreatureSize`                       |
| Inhaltspaket                         | `ContentPack`, Quelle `pack:<id>`    |
| Charakterbogen (berechnet)           | `DerivedSheet`                       |
| SRD 5.1 / SRD 5.2.1                  | Quellen `srd51` / `srd521`           |
