# Kampf-Dateien

Die Spielleitung kann einen gespeicherten Kampf als JSON vorbereiten und unter **Kampf › Gespeicherte Kämpfe ›
Importieren** einfügen oder als Datei wählen. Die Vorschau zeigt jeden Eintrag mit RK, TP, HG und den erkannten
Angriffen; erst wenn alles erkannt ist, lässt sich der Kampf anlegen. Das Symbol mit dem Pfeil nach unten in jeder
Zeile lädt einen Kampf als Datei herunter, die sich unverändert wieder einlesen lässt. „Vorlage kopieren“ legt eine
Anleitung samt Format (Felder mit ihren Typen) in die Zwischenablage, die man direkt einem Chatbot geben kann.

Im laufenden Kampf holt **Hinzufügen › Importieren** die Gegner derselben Formate dazu, auch eigene Wertekästen. Der
Name in der Datei zählt dort nicht; die neuen Gegner kommen ohne Initiative an. „Vorlage kopieren“ beschreibt dort nur
einzelne Gegner statt eines ganzen Kampfes.

## Formen

```json
{
  "name": "Überfall am Hohlweg",
  "foes": [
    { "monster": "Wolf", "count": 3, "initiative": "individual" },
    { "monster": "Oger", "hidden": true },
    { "count": 2, "custom": { "unitName": "Kultpriester", "maxHP": 27, "armorClass": 13 } }
  ]
}
```

- Jeder Eintrag in `foes` wird eine eigene Gruppe. `count` ist die Anzahl (Standard 1, höchstens 20, zusammen
  höchstens 60), `hidden: true` verbirgt die Gruppe vor den Mitspielern. Gleiche Gegner teilen sich eine Initiative;
  mit `"initiative": "individual"` würfelt jeder für sich (in der Vorbereitung: Kettensymbol neben dem Würfel).
- `monster` sucht im Bestiarium der Regelversion des Abenteuers, per Name („Eulenbär“) oder Kennung (`eulenbaer`),
  ohne auf Groß- und Kleinschreibung zu achten. Unbekannte Namen meldet die Vorschau.
- `custom` ist ein Wertekasten im Format `CustomEntity` des Kampf-Trackers CLASH!. Er lebt nur in diesem Kampf und
  landet nicht im Bestiarium.
- Statt des Kampf-Formats geht auch ein einzelner CLASH!-Wertekasten oder eine Liste davon (je ein Gegner, der
  Kampfname bleibt frei).

## Eigene Wertekästen (`custom`)

Pflicht sind nur `unitName`, `maxHP` und `armorClass`. Fehlt der Rest, gilt ein mittelgroßer Humanoide mit lauter
Zehnen, 30 Fuß Bewegung und HG 0. Unbekannte Felder (etwa `dataSlug`) werden ignoriert, Zahlen dürfen als Text kommen.

| Feld                                                               | Bedeutung                                                            |
| ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| `unitSize`, `unitType`                                             | „Small“, „Humanoid (Goblinoid)“; auch deutsch („Klein“)              |
| `strScore` … `chaScore`, `strSave` … `chaSave`                     | Attributswerte und Rettungswurf-Gesamtboni (Standard: Modifikator)   |
| `challengeRating`, `experiencePoints`                              | „0.25“ oder „1/4“; 0 EP heißt: EP nach HG                            |
| `speedWalk`, `speedFly`, `speedClimb`, `speedBurrow`, `speedSwim`  | in Fuß, werden zu Metern (30 ft → 9 m)                               |
| `skills`                                                           | „Perception +4, Stealth +6“                                          |
| `senses`                                                           | „Darkvision 60 ft., passive Perception 14“                           |
| `specialAbilities`, `spellActions`                                 | Merkmale (`{ "name", "desc" }`)                                      |
| `standardActions`, `bonusActions`, `reactions`, `legendaryActions` | Aktionen; `legendaryDescription` leitet die legendären ein           |
| `initiative`, `hitDice`                                            | nicht in CLASH!; der Export schreibt sie, damit nichts verloren geht |

Texte bleiben, wie sie sind (also meist englisch). Angriffe bekommen Bonus, Reichweite und Schaden als Kästchen, wenn
sie so beginnen wie im Regelwerk: englisch „Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 4 (1d6 + 1)
piercing damage.“ (2014) oder „Melee Attack Roll: +3, reach 5 ft. Hit: …“ (2024), deutsch wie im SRD.

## Export

Unveränderte Gegner aus dem Bestiarium stehen als `monster` mit ihrem Namen in der Datei, angepasste und eigene als
`custom` mit dem ganzen Wertekasten. Wurde in einer Gruppe nur ein Gegner angepasst, wird er ein eigener Eintrag.
Helden stehen nicht in der Datei; sie kommen wie immer erst beim Abrufen dazu.
