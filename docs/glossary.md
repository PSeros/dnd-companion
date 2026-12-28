# Glossar (Ubiquitous Language)

Die UI ist deutsch, der Code englisch. Für jedes Konzept gibt es **genau einen** Begriff pro Sprache [Clean Code 4.1].
Neue Begriffe kommen zuerst hierher und dann in den Code.

## Organisation

| UI (Deutsch)                     | Code (Englisch)          | Bemerkung                                                                      |
| -------------------------------- | ------------------------ | ------------------------------------------------------------------------------ |
| Abenteuer                        | `Campaign`               | Die Runde mit Mitgliedern, Wiki, Sessions. Regelversion fest pro Abenteuer.    |
| Spielleitung (SL)                | `GameMaster`, Rolle `gm` | Rollenname „Spielleitung“, Kurzform „SL“                                       |
| Spieler:in                       | Rolle `player`           |                                                                                |
| Mitglied                         | `CampaignMember`         |                                                                                |
| Einladung                        | `CampaignInvite`         | Link für Mitspieler:innen mit Ablauf und max. Nutzungen                        |
| Registrierungslink               | `RegistrationInvite`     | Erlaubt ein Konto ohne Abenteuer, mit Ablauf und max. Nutzungen                |
| Konto                            | `Account`                | Anmeldung mit E-Mail und Passwort                                              |
| Admin                            | `InstanceAdmin`          | Das älteste Konto der Instanz                                                  |
| Passwort-Link                    | `PasswordResetLink`      | Setzt ein Passwort einmal neu, 24 h gültig; der Admin gibt ihn selbst weiter   |
| Verwaltung                       | `admin` (Route `/admin`) | Registrierungslinks und Konten, nur für den Admin                              |
| Session                          | `PlaySession`            | „Session“ allein ist im Code für Login-Sitzungen reserviert                    |
| Session-Beitrag                  | `SessionContribution`    | Mit eigener Sichtbarkeit; ändert nur, wer ihn geschrieben hat                  |
| Rückblick („Was bisher geschah“) | `recap`                  | Teil der `PlaySession`, schreibt nur die SL                                    |
| Bericht                          | `report`                 | Teil der `PlaySession`, schreibt jedes Mitglied                                |
| Notiz                            | `Note`                   | Zettel auf der Pinnwand; abhaken darf, wer ihn sieht, ändern nur der Verfasser |
| Angepinnt                        | `pinned`                 | Steht auf der Pinnwand vorn; pinnt nur der Verfasser                           |
| Wiki-Seite                       | `WikiPage`               | Typ frei wählbar, gruppiert den Baum; Vorlagen schlagen ihn nur vor            |
| Vorlage                          | `WikiTemplate`           | Liefert Text zum Start und dauerhaft die Felder des Steckbriefs                |
| Steckbrief                       | `WikiProperty`           | Felder kommen aus der Vorlage, auf der Seite trägt man nur die Werte ein       |
| Geheimblock                      | `> [!sl]`                | Nur die SL liest und schreibt ihn; der Server filtert ihn für Mitspieler       |
| Erwähnt in                       | `backlinks`              | Sichtbare Seiten, die auf diese Seite verlinken                                |
| Fraktion / Gilde                 | `Faction`                |                                                                                |
| Ort                              | `Place`                  | Hierarchie über `parent`                                                       |
| Sichtbarkeit                     | `Visibility`             | `party` (Gruppe), `private` (Privat), `selected_users` (Ausgewählte)           |
| Regelversion                     | `Edition`                | `2014`, `2024`                                                                 |
| Optionale Regeln                 | `CampaignRules`          | Legt die SL fest, etwa die Traglast (`EncumbranceRule`: aus/einfach/Variante)  |

## Charakter

| UI (Deutsch)                                                                  | Code (Englisch)                                                                | Abkürzung UI                 |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------- |
| Charakter                                                                     | `Character`                                                                    |                              |
| Helden (die Charaktere eines Abenteuers, je Charakter höchstens eines)        | `CampaignHeroes`, `Character.campaignId`                                       |                              |
| Öffentliches Profil (sieht die ganze Gruppe, den Bogen nur Besitzer und SL)   | `Character.profile`                                                            |                              |
| Aufbau (Volk, Klassen, Hintergrund …)                                         | `CharacterBuild`                                                               |                              |
| Freier Modus (eigenes Volk, eigene Klasse …)                                  | `BuildChoice` mit `source: 'custom'`                                           |                              |
| Punktekauf / Standardreihe / 4W6 würfeln / frei eintragen                     | `pointBuy` / `standardArray` / `rolled` / `manual` (`AbilityScoreMethod`)      |                              |
| Offener Punkt im Aufbau                                                       | `BuildProblem`                                                                 |                              |
| Erhöhungen des Volkes frei verteilen (optionale Regel „Herkunft anpassen“)    | `reassignedSpeciesIncreases`                                                   |                              |
| Spielstand (TP, Ressourcen, Effekte …)                                        | `CharacterState`                                                               |                              |
| Stufe                                                                         | `level`                                                                        |                              |
| Stufenaufstieg (Entscheidungen je Klassenstufe)                               | `LevelUp`; gespeichert als `ClassLevels.levelUps` (`ClassLevelUp`)             |                              |
| Charakter bearbeiten (Wizard mit vorhandenem Stand)                           | `UpdateCharacter`, `WizardEditing`                                             |                              |
| Stufe zurücknehmen                                                            | `withoutLastLevel`                                                             |                              |
| Klassenkombination / weitere Klasse                                           | multiclass (`missingMulticlassAbilities`, `LevelUpTarget` `new`)               |                              |
| Attributswerterhöhung (ein Talent)                                            | `abilityScoreImprovement` (`LevelFeat`)                                        |                              |
| Epische Gabe (2024, Stufe 19)                                                 | `epicBoon` (`FeatGrant`)                                                       |                              |
| Wahl eines Merkmals (Kampfstil, Anrufungen, Expertise)                        | `FeatureChoice`; gewählt: `CharacterBuild.featureChoices` (`FeatureSelection`) |                              |
| Wirkung eines Merkmals (rechnet mit)                                          | `FeatureEffect` (Bedingung `ArmorCondition`/`WeaponCondition`)                 |                              |
| Mechanik eines Eintrags (ausgelöst, gewährt)                                  | `EntryMechanics`                                                               |                              |
| Anwendungen eines Merkmals                                                    | `FeatureUses`                                                                  |                              |
| Eigene Anpassung                                                              | `CustomAdjustment`                                                             |                              |
| Klassenoptionen (Schritt im Stufenaufstieg)                                   | `options` (`LevelUpStep`)                                                      |                              |
| Volk (2014) / Spezies (2024)                                                  | `species`                                                                      |                              |
| Klasse / Unterklasse                                                          | `characterClass` / `subclass`                                                  |                              |
| Hintergrund                                                                   | `background`                                                                   |                              |
| Attribut                                                                      | `Ability`                                                                      |                              |
| Stärke, Geschicklichkeit, Konstitution, Intelligenz, Weisheit, Charisma       | `strength`, `dexterity`, `constitution`, `intelligence`, `wisdom`, `charisma`  | STÄ, GES, KON, INT, WEI, CHA |
| Attributswert                                                                 | `abilityScore`                                                                 |                              |
| Modifikator                                                                   | `abilityModifier`                                                              | Mod                          |
| Übungsbonus                                                                   | `proficiencyBonus`                                                             | ÜB                           |
| Rettungswurf                                                                  | `savingThrow`                                                                  | RW                           |
| Fertigkeit                                                                    | `Skill`                                                                        |                              |
| Expertise                                                                     | `expertise`                                                                    |                              |
| Rüstungsklasse                                                                | `armorClass`                                                                   | RK                           |
| Trefferpunkte                                                                 | `hitPoints`                                                                    | TP                           |
| Temporäre Trefferpunkte                                                       | `temporaryHitPoints`                                                           | temp. TP                     |
| Trefferwürfel                                                                 | `hitDice`                                                                      | TW                           |
| Todesrettungswürfe                                                            | `deathSaves`                                                                   |                              |
| Bewegungsrate                                                                 | `speed`                                                                        |                              |
| Initiative                                                                    | `initiative`                                                                   |                              |
| Inspiration / Heldenhafte Inspiration                                         | `inspiration`                                                                  |                              |
| Talent                                                                        | `Feat`                                                                         |                              |
| Merkmal (Klasse/Volk)                                                         | `Feature`                                                                      |                              |
| Ressource (Kampfrausch, Ki …)                                                 | `ResourcePool`; aus der Klasse: `ClassResource`                                |                              |
| Kurze Rast / Lange Rast                                                       | `shortRest` / `longRest`                                                       |                              |
| Gegenstand                                                                    | `Item`                                                                         |                              |
| Inventar / Inventareintrag                                                    | `Inventory` / `InventoryEntry`                                                 |                              |
| Am Körper                                                                     | `InventoryEntry.containerId === null`                                          |                              |
| Angelegt (Rüstung, Schild, geführte Waffe, getragener Ring … – nur am Körper) | `InventoryEntry.equipped`                                                      |                              |
| Behälter (Rucksack, Nimmervoller Beutel …)                                    | `container`                                                                    |                              |
| Eigener Gegenstand (nur für einen Charakter)                                  | `CustomItem`                                                                   |                              |
| Grundwaffe / Grundrüstung eines magischen Gegenstands                         | `baseItem`                                                                     |                              |
| Einstimmung                                                                   | `attunement`                                                                   |                              |
| Ladungen                                                                      | `charges`                                                                      |                              |
| Favorit                                                                       | `favorite`                                                                     |                              |
| Münzen: Kupfer, Silber, Elektrum, Gold, Platin                                | `Coins`: `cp`, `sp`, `ep`, `gp`, `pp`                                          | KM, SM, EM, GM, PM           |
| Wechseln (größere Münzen anbrechen)                                           | `payCoinsWithChange`                                                           |                              |
| Traglast / Belastung                                                          | `carryingCapacity` / `Encumbrance`                                             |                              |
| Begleiter                                                                     | `Companion`                                                                    |                              |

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
| Zauberbuch (Magier)                       | `spellbook`                              |
| Zauber des Charakters                     | `CharacterSpell`                         |
| Wirken                                    | `castSpell`                              |
| Abhaken / Zurückholen (Platz, Ressource)  | `spendResource` / `regainResource`       |

## Kampf

| UI (Deutsch)                         | Code (Englisch)                             |
| ------------------------------------ | ------------------------------------------- |
| Kampf / Begegnung                    | `Encounter`                                 |
| Kampfteilnehmer                      | `Combatant`                                 |
| Gegner (Kopie des Wertekastens)      | `FoeCombatant`                              |
| Gespeicherter Kampf (`preparing`)    | `Encounter`, Abrufen: `recallEncounter`     |
| Kampf-Datei (Import/Export als JSON) | `EncounterFile`, `ImportEncounter`          |
| Eigener Wertekasten (nur im Kampf)   | `custom`-Eintrag, `MonsterData`             |
| CLASH!-Wertekasten                   | `ClashEntity` (`@dnd/content/clash`)        |
| Leiste am unteren Rand               | `BattleBar`                                 |
| Verlauf (nur Spielleitung)           | `EncounterLogEntry`                         |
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

| UI (Deutsch)                            | Code (Englisch)                      |
| --------------------------------------- | ------------------------------------ |
| Kompendium                              | `Compendium`                         |
| Kompendium-Eintrag                      | `ContentEntry`                       |
| Monster / Bestiarium                    | `Monster` / `bestiary`               |
| Wertekasten (Werteblock eines Monsters) | `Monster`                            |
| Herausforderungsgrad (HG)               | `challengeRating`                    |
| Kreaturentyp (Tier, Untoter …)          | `CreatureType`                       |
| Merkmal / Aktion eines Monsters         | `MonsterTrait`                       |
| Weitere Bewegung (Fliegen, Schwimmen …) | `MovementMode` außer `walk`          |
| Schatzkammer (alle Gegenstände)         | `Item`, Filter `ItemFilter`          |
| Seltenheit                              | `ItemRarity`                         |
| Ausrüstungspaket (Entdeckerausrüstung)  | `Item.contents`                      |
| Meisterschaft (Waffe, 2024)             | `WeaponStats.mastery`                |
| Homebrew                                | `homebrew` (Quelle), `HomebrewEntry` |
| Homebrew-Kreatur, gebunden an Zauber …  | `HomebrewCreature`, `bindings`       |
| Fähigkeit (Merkmal, Talent …)           | `Feature`                            |
| Talentkategorie                         | `FeatCategory`                       |
| Gruppe (Unterklasse, Optionsliste …)    | `Feature.origin`, Filter `origins`   |
| Volk/Spezies einer Fähigkeit            | `Feature.species`                    |
| Klasse (Eintrag mit Klassentabelle)     | `ClassDescription`                   |
| Hauptmerkmale einer Klasse              | Felder von `ClassDescription`        |
| Klassentabelle                          | `ClassTable`                         |
| Volk (2014) / Spezies (2024)            | `Species`                            |
| Unterart (Hochelf)                      | `Species` mit `parent`               |
| Attributswerterhöhung (Volk, 2014)      | `AbilityScoreIncrease`               |
| Hintergrund                             | `Background`                         |
| Herkunftstalent (Hintergrund, 2024)     | `Background.feat`                    |
| Größe (Klein, Mittelgroß …)             | `CreatureSize`                       |
| Inhaltspaket                            | `ContentPack`, Quelle `pack:<id>`    |
| Charakterbogen (berechnet)              | `DerivedSheet`                       |
| SRD 5.1 / SRD 5.2.1                     | Quellen `srd51` / `srd521`           |
