# Inhaltspakete

Ein Inhaltspaket ergänzt das Kompendium um Zauber, Fähigkeiten, Völker/Spezies, Hintergründe, Gegenstände und
Wertekästen, die nicht im SRD stehen – etwa Unterklassen, Talente und Spezies aus euren Büchern. Pakete gelten für **alle Benutzer der Instanz**, wie das SRD (anders als
Homebrew, das einem Benutzer gehört). Sie erscheinen in Katalogen, Filtern („Regeln & Quelle“), Tooltips und Strg+K.

> **Nie ins App-Repository.** Buchinhalte gehören in ein eigenes, privates Repository und werden nur in die Datenbank
> eurer Instanz hochgeladen. `inhalte/` ist deshalb in `.gitignore`, `.dockerignore` und `.vercelignore` eingetragen.

## Aufbau

```
dnd-inhalte/                  ← privates Repository, hochgeladen mit pnpm content:push
  phb-2024/                   ← ein Paket; der Ordnername ist seine Kennung (URL: ?quelle=phb-2024)
    paket.yaml
    zauber/schauerlicher-strahl.md
    unterklassen/erzfee/feenhafte-gestalt.md
    spezies/aasimar.md
    spezies/aasimar/himmlische-resistenz.md
    hintergruende/laternentraeger.md
    talente/zaeh.md
    gegenstaende/hammer-der-bergfeste.md
    wertekaesten/nebelwolf.md
  xanathar-2014/
    paket.yaml
    …
```

- Jeder Unterordner mit einer `paket.yaml` ist ein Paket. Liegt `paket.yaml` direkt im hochgeladenen Ordner, ist er
  selbst das (einzige) Paket.
- Innerhalb eines Pakets dürft ihr Ordner frei gliedern; die Art steht in jeder Datei.
- Markdown-Dateien **ohne** Kopf (z. B. `README.md`, Notizen) werden übersprungen, ebenso versteckte Ordner wie `.git`
  oder `.obsidian`.

### `paket.yaml`

```yaml
name: PHB 2024 # Anzeigename, z. B. im Quellenfilter und auf der Detailseite
edition: 2024 # 2014 oder 2024 – gilt für alle Einträge des Pakets
```

## Einträge

Eine Datei pro Eintrag: oben ein YAML-Kopf zwischen zwei `---`-Zeilen, darunter die Beschreibung als Markdown (Absätze,
Listen, **Fettes**, Tabellen wie in der App). Feldnamen und Auswahlwerte sind englisch wie im Code (Tabellen unten),
Texte deutsch. Unbekannte Felder sind ein Fehler – so fallen Tippfehler auf.

### Zauber

```markdown
---
type: spell
name: Funkenregen
level: 2 # 0 = Zaubertrick
school: evocation
classes: [sorcerer, wizard]
castingTime: Aktion
range: 18 Meter
components: V, G, M (ein Feuerstein)
duration: Konzentration, bis zu 1 Minute
ritual: false # optional, Standard: false
concentration: true # optional, Standard: Wirkungsdauer beginnt mit „Konzentration“
higherLevels: | # optional
  Der Schaden steigt um 1W6 für jeden Grad über dem 2.
---

Ein Schauer glühender Funken …
```

### Fähigkeiten

| `type`              | Pflichtfelder             | Optional                                                | Bedeutung                                            |
| ------------------- | ------------------------- | ------------------------------------------------------- | ---------------------------------------------------- |
| `classFeature`      | `name`, `origin`, `class` | `level`, `prerequisite`, Mechanik                       | Klassenmerkmal oder Option (`origin`: Optionsliste)  |
| `subclassFeature`   | `name`, `origin`, `class` | `level`, `prerequisite`, Mechanik                       | Merkmal einer Unterklasse (`origin`: Unterklasse)    |
| `speciesTrait`      | `name`, `origin`          | `species`, `level`, `prerequisite`, Mechanik            | Volks-/Speziesmerkmal (`origin`: Volk oder Unterart) |
| `feat`              | `name`                    | `category`, `prerequisite`, `abilityIncrease`, Mechanik | Talent                                               |
| `backgroundFeature` | `name`, `origin`          |                                                         | Hintergrundmerkmal (`origin`: Hintergrund)           |

- `origin` ist die **Gruppe** im Filter: Unterklasse („Erzfeen-Schutzherr“), Optionsliste („Schauerliche Anrufung“),
  Volk bzw. Unterart („Hochelf“) oder Hintergrund.
- `species` nur bei Unterarten: das übergeordnete Volk (`origin: Hochelf`, `species: Elf`). Fehlt es, gilt `origin`.
- `level`: Klassenstufe 1–20, ab der das Merkmal gilt; bei Volksmerkmalen die Charakterstufe (ein Teil, der erst
  „ab Stufe 3“ gilt, wird ein eigener Eintrag mit `level: 3`). Bei Optionen ist es die Stufe der Voraussetzung.
- `category` bei Talenten; nach den Regeln von 2014 ist `general` der Standard.
- `abilityIncrease` bei Halbtalenten: die Attribute, von denen beim Stufenaufstieg eins um 1 steigt, z. B.
  `abilityIncrease: [strength, dexterity]`, oder `abilityIncrease: any` für jedes. Fehlt es, hebt das Talent kein
  Attribut.

#### Mechanik: Wahl, Wirkung, Anwendungen

Ohne diese Felder ist eine Fähigkeit reiner Text. Mit ihnen fragt die App die Wahl ab (Wizard, Bearbeiten,
Stufenaufstieg) und rechnet die Wirkung in den Bogen ein; im Bogen trägt sie dann ein Rechner-Zeichen. Ersetzt ein
Eintrag nur den Text eines SRD-Eintrags gleicher Kennung, behält er dessen Mechanik, solange er keine eigene angibt.

| Feld      | Beispiel                                                                                   | Bedeutung                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `choice`  | `{ from: Kampfstil, names: [Duellieren, Verteidigung], count: 1 }`                         | Wahl aus den Einträgen mit `origin: Kampfstil` (`names`: nur diese)                                                                        |
|           | `{ from: Schauerliche Anrufung, count: { column: Bekannte Anrufungen }, swappable: true }` | Anzahl aus der Klassentabelle; mit jedem Aufstieg eine tauschbar                                                                           |
|           | `{ from: Metamagie, count: { steps: { 3: 2, 10: 3, 17: 4 } } }`                            | Anzahl nach Klassenstufe                                                                                                                   |
|           | `{ feats: fightingStyle, count: 1 }` · `{ expertise: true, count: 2 }`                     | Talente einer Kategorie · Expertise in geübten Fertigkeiten                                                                                |
|           | `{ skills: [nature, survival], count: 1 }` · `{ skills: any, count: 2 }`                   | Übung in Fertigkeiten aus der Liste oder in beliebigen                                                                                     |
|           | `{ savingThrows: any, count: 1 }`                                                          | Übung im Rettungswurf des gewählten Attributs (Widerstandsfähig); auch als Liste                                                           |
|           | `{ spells: { lists: [bard, wizard], cantrips: 2, spells: 1 } }`                            | Zauber aus einer gewählten Klassenliste (Eingeweihter der Magie), Attribut der Liste; ohne `count`. Siehe unten                            |
| `effects` | `[{ armorClass: 1, when: wearingArmor }]`                                                  | Liste von Wirkungen, je **ein** Wert (siehe unten)                                                                                         |
| `uses`    | `{ count: proficiencyBonus, recharge: longRest }`                                          | Anwendungen zum Abhaken; `count` auch Zahl oder `{ ability: charisma, bonus: 1, minimum: 1 }`; `recharge`: `shortRest`, `longRest`, `dawn` |

Zauberwahl (`spells`): Man wählt eine der `lists` (`bard`, `cleric`, `druid`, `paladin`, `ranger`, `sorcerer`,
`warlock`, `wizard`), dann `cantrips` Zaubertricks und `spells` Zauber des Grades `level` (Standard 1) aus dieser
Liste; über „Auch andere“ geht jeder Zauber. Das Attribut ist das der Liste (Barde, Hexenmeister, Paladin, Zauberer:
Charisma; Druide, Kleriker, Waldläufer: Weisheit; Magier: Intelligenz) oder, mit `abilities: [intelligence, wisdom,
charisma]`, eins davon zur Wahl. Die Fähigkeit gewährt die gewählten Zauber: Zaubertricks beliebig oft, die übrigen
einmal je lange Rast ohne Zauberplatz (mit Plätzen auch sonst). Nennt ein Hintergrund das Talent mit Klasse in
Klammern („Eingeweihter der Magie (Kleriker)“), steht nur diese Liste zur Wahl.

Werte in `effects`:

- Zahlen: `armorClass`, `speed` (Meter), `hitPointMaximum`, `initiative`, `savingThrows`, `attackRolls`. Statt einer Zahl
  geht ein Wert nach Stufe, `{ steps: { 2: 3, 6: 4.5 } }` (Klassenstufe, bei Volk und Talent Charakterstufe), oder nach
  Attributsmodifikator, `{ ability: charisma, minimum: 1 }` (Aura des Schutzes).
- `armorClassFormula: { base: 10, abilities: [dexterity, constitution] }`, `resistance: fire` (oder `all`),
  `immunity: poison`, `conditionImmunity: poisoned`.
- Sinne in Metern: `darkvision`, `blindsight`, `tremorsense`, `truesight`. Bewegungsarten: `fly`, `climb`, `swim`,
  `burrow` (Meter oder `walking` für „so schnell wie zu Fuß“).
- `advantage` und `disadvantage` mit Geltungsbereich `{ test, ability, skill, against }` (jedes Feld optional, `{}` =
  alle W20-Würfe). `against` macht daraus einen Hinweis am Bogen statt eines festen Vorteils: ein Zustand (`charmed`,
  `frightened`, `poisoned` …), eine Kreaturenart (`fiendsAndUndead`, `undead`, `demons`, `dragons`, `giants`,
  `constructs`, `elementals`, `dwarves`) oder `poison`, `magic`, `spells`, `concentration`, `traps`, `secretDoors`,
  `disguise`, `visibleEffects`, `magicalPlants`, `gases`, `dragonBreath`, `extremeCold`, `sight`, `climbing`,
  `swimming`, `jumping`, `breakingDoors`, `examining`, `silentMovement`, `sphereOfAnnihilation`.
- `halfProficiency: { test: abilityCheck, rounding: down }` (halber Übungsbonus auf ungeübte Würfe, `rounding: up`
  rundet auf), `minimumRoll: { value: 10, test: abilityCheck, proficientOnly: true }`, `criticalRange: 19`.
- Heilzauber des Charakters: `healingBonus: { base: 2, perSpellLevel: 1 }` rechnet 2 + Grad in den Würfelvorschlag
  (Jünger des Lebens; `slotOnly: true` nur mit Zauberplatz), `maximumHealing: true` zählt jeden Heilwürfel voll.
- `weaponAttack`/`weaponDamage` für Waffenangriffe, `weaponDice: { dice: 1W8, type: radiant }` für Zusatzwürfel bei
  Treffern. Mit `against: dragons` (Kreaturenart wie oben) oder `onNatural20: true` steht der Zusatzschaden nur als
  Hinweis am Angriff.
- `abilityScore: { ability: constitution, value: 19, operation: atLeast }` für Attributswerte; `operation` ist `add`
  (Standard), `atLeast` oder `set`, bei `add` begrenzt `maximum` (Ionenstein: `value: 2, maximum: 20`).

Dazu optional:

- `when`: Rüstung `wearingArmor`, `noArmor`, `noArmorNoShield`, `noHeavyArmor`; Waffen `rangedWeapon`, `meleeWeapon`,
  `oneHandedMeleeWeapon`, `heavyWeapon`, `thrownWeapon`, `strengthMeleeWeapon`, `bow` (Bögen, keine Armbrüste),
  `thisWeapon` (nur Angriffe mit dem Gegenstand selbst), `thrownAttack`, `unarmed` (Pflicht für `weaponAttack`/
  `weaponDamage`, erlaubt bei `weaponDice`; die letzten beiden stehen nur als Hinweis am Angriff).
- `per`: wächst mit `classLevel`, `characterLevel` oder `proficiencyBonus` (Zwergische Zähigkeit: `hitPointMaximum: 1,
per: characterLevel`). Nicht zusammen mit einem Wert nach Stufe oder Attribut.

#### Mechanik: Wirkungen, Schalter, Gewährtes

Zauber dürfen `actions` angeben, Fähigkeiten zusätzlich `toggles`, `grants` und `cost`. Einträge mit `actions` öffnen beim
Wirken oder Auslösen einen Dialog mit Zielen; Zauber kosten dabei einen Platz, Fähigkeiten ihre `uses` oder, mit `cost`,
Punkte einer Klassenressource.

| Feld                            | Beispiel                                                                                                                  | Bedeutung                                                                                                     |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `actions`: `apply`              | `{ targets: { allies: 3, perSlotAbove: 1 }, duration: { concentration: true, rounds: 10 }, apply: { attackRolls: 1W4 } }` | Legt eine Wirkung auf die Ziele; `perSlotAbove`: mehr Ziele je Platz-Grad über dem Zaubergrad                 |
| `actions`: `heal`               | `{ targets: { allies: 1 }, heal: entered }`                                                                               | Heilt sofort; `entered` wird eingetippt, eine Zahl ist vorbelegt, `{ amount: 70, perSlotAbove: 10 }` wächst   |
| `actions`: `temporaryHitPoints` | `{ targets: { allies: 6 }, temporaryHitPoints: { perLevel: 1, ability: charisma } }`                                      | Temporäre TP: Stufe × `perLevel` plus Modifikator plus `base`, dazu `perSlotAbove`; `entered` wird eingetippt |
| `actions`: `summon`             | `{ summon: { creatures: [Eule, Katze], count: 1, exclusive: true } }`                                                     | Ruft eine der Kreaturen (Namen aus dem Bestiarium); `exclusive`: neu gewirkt ersetzt es seine eigenen Wesen   |
| `actions`: `cure`               | `{ targets: { allies: 1 }, cure: { conditions: [blinded, poisoned], pick: one } }`                                        | Beendet die Zustände; `pick: one` (Standard `all`): der Spieler wählt beim Wirken einen                       |
| `cost`                          | `{ pool: barbarian.rage, amount: 1 }`                                                                                     | Auslösen kostet Punkte der Klassenressource statt `uses`; `amount: entered` = eingetippte Heilung je Ziel     |
| `toggles`                       | `[{ weaponAttack: -2, weaponDamage: 4, when: rangedWeapon }]`                                                             | Schalter im Reiter Merkmale; `when` wie bei `effects`                                                         |
|                                 | `[{ apply: { conditionImmunity: [charmed, frightened] } }]`                                                               | Schalter mit Werten wie bei `apply`, ohne Werte nach Stufe                                                    |
| `grants`: `spells`              | `{ spells: [{ name: Wunden heilen, uses: 1, recharge: longRest }] }`                                                      | Gewährt einen Zauber mit eigenem Vorrat; seine Wirkung kommt vom Zauber                                       |
|                                 | `uses: atWill` · `uses: proficiencyBonus` · `uses: { resource: druid.wildShape }` · `minLevel: 3`                         | Beliebig oft · Übungsbonus-mal · aus einer Klassenressource · erst ab Stufe 3; `recharge` Standard `longRest` |
| `grants`: `preparedSpells`      | `{ preparedSpells: { 3: [Segnen, Wunden heilen], 5: [Beistand] } }`                                                       | Immer vorbereitet ab Klassenstufe, mit normalen Plätzen gewirkt; steht im Reiter Zauber                       |
| `grants`: `savingThrows`        | `{ savingThrows: [constitution] }`                                                                                        | Übung in diesen Rettungswürfen                                                                                |
| `grants`: `skills`              | `{ skills: [athletics] }`                                                                                                 | Übung in diesen Fertigkeiten                                                                                  |

Ziele: `allies` (Standard 1, `any` für jede Kreatur deiner Wahl), `perSlotAbove`, `self: true` für Reichweite „Selbst“
(nur der Wirkende). Dauer: `concentration`, `rounds` (1 Minute = 10) oder für 8 und 24 Stunden `endsOnRest: longRest`;
ohne beides gilt die Wirkung, bis jemand sie beendet. Zu `heal: entered` und `temporaryHitPoints: entered` zeigt der
Dialog mit `roll`, was zu würfeln ist, z. B. `roll: { dice: 1W8, dicePerSlotAbove: 1, ability: spellcasting }`; möglich
sind auch `bonus`, `bonusPerSlotAbove`, `perLevel` (× Klassenstufe), `diceByLevel: { 1: 1W8, 7: 2W8 }` und `half: true`. `whileTemporaryHitPoints: true` beendet sie, sobald das Ziel keine
temporären TP mehr hat (Rüstung von Agathys). `summon` kennt zusätzlich `perSlotAbove` für mehr Wesen je Grad.

Werte in `apply`: `attackRolls` und `savingThrows` (Zahl oder Würfel wie `1W4`), `armorClass`, `speed`, `hitPointMaximum`,
`resistance`, Bewegungsarten `fly`, `climb`, `swim`, `burrow` (Meter oder `walking` für „so schnell wie zu Fuß“),
`weaponDice: { dice: 1W4, type: radiant, when: meleeWeapon }` (ohne `type` in der Schadensart der Waffe, ohne `when` bei
jeder Waffe), `weapon: { attack: 0, damage: 2, when: strengthMeleeWeapon }`, `resistance` und `conditionImmunity` (einer
oder eine Liste), `advantage` und `disadvantage` (Geltungsbereich wie bei `effects` oder eine Liste davon) und
`condition: invisible` für einen Zustand auf den Zielen. Zahlen und Würfel dürfen nach Stufe wachsen, `{ steps: { 1: 2,
9: 3 } }` bzw. `{ steps: { 1: 1W6, 5: 1W8 } }` (Kampfrausch-Schaden, Inspirationswürfel), oder einem
Attributsmodifikator folgen, `{ ability: charisma, minimum: 1 }`. `apply: {}` ist nur ein Zeichen mit Dauer und Konzentration (Todesschutz). Neben `apply`
dürfen stehen:

- `variants: [{ name: Feuer, apply: { resistance: fire } }, …]`: Beim Wirken wird genau eine gewählt, ihre Werte kommen
  dazu, der Name steht in Klammern hinter dem Zauber.
- `higherSlots: [{ minSlot: 4, apply: { … } }]`: Ab diesem Platz-Grad gelten diese Werte statt `apply`.

Eine Wirkung aus einem Konzentrationszauber endet mit der Konzentration, ebenso gerufene Wesen. Wer bei einer Fähigkeit
eine andere Eigenschaft frei wählt (etwa eine Drachenart), legt je Möglichkeit einen Eintrag an und nutzt `choice` wie bei
Kampfstilen.

Für Druidenzirkel ändert `wildShape` die Tiergestalt (ohne `when` und `per`, je Wirkung genau ein Wert):

| Wert                                                           | Bedeutung                                                                                                                            |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `wildShape: { maxChallenge: { divisor: 3, minimum: 1 } }`      | Höchster HG = Druidenstufe ÷ 3 (abgerundet), mindestens 1 – gilt, wenn höher als die Tabelle; Fliegen/Schwimmen bleiben nach Tabelle |
| `wildShape: { armorClass: { base: 13, ability: wisdom } }`     | RK in Tiergestalt mindestens 13 + WEI-Modifikator                                                                                    |
| `wildShape: { temporaryHitPoints: 3 }`                         | Temporäre TP beim Verwandeln = Druidenstufe × 3 (nur Regeln von 2024, die temporäre TP geben)                                        |
| `wildShape: { forms: [Luftelementar, Erdelementar], cost: 2 }` | Diese Wertekästen (nach Name) zusätzlich, ohne Rücksicht auf Typ und HG; kosten `cost` Anwendungen                                   |
| `wildShape: { savingThrow: constitution, bonus: wisdom }`      | In Tiergestalt kommt der WEI-Modifikator auf KON-Rettungswürfe                                                                       |
| `wildShape: { slotHealing: 8 }`                                | Verwandelt einen Zauberplatz verbrauchen: 1W8 TP je Grad (Kampf-Tiergestalt); der Bogen zeigt dafür eine Heilung per Platz           |

Für Tiergefährten erlaubt `companion` den Bund (ohne `when` und `per`): `companion: { hitPointsPerLevel: 4 }` zeigt neben „Rufen“ den Schalter „Als Tiergefährte“. Das Wesen bekommt dann den Übungsbonus auf RK, Angriff, Schaden, geübte Rettungswürfe und Fertigkeiten, und sein TP-Maximum ist mindestens Klassenstufe × 4.

```markdown
---
type: subclassFeature
name: Zirkelgestalten
origin: Zirkel des Mondes
class: druid
level: 2
effects:
  - wildShape: { maxChallenge: { divisor: 3, minimum: 1 } }
---

Die Riten deines Zirkels …
```

```markdown
---
type: speciesTrait
name: Segen der Rabenkönigin
origin: Shadar-kai
species: Elf
uses: { count: proficiencyBonus, recharge: longRest }
---

Als Bonusaktion kannst du dich …
```

```markdown
---
type: classFeature
name: Kampfwut
origin: Probeklasse
class: barbarian
level: 1
cost: { pool: barbarian.rage, amount: 1 }
actions:
  - targets: { self: true }
    duration: { rounds: 10 }
    apply:
      resistance: [bludgeoning, piercing, slashing]
      advantage: { test: savingThrow, ability: strength }
      weapon: { damage: { steps: { 1: 2, 9: 3, 16: 4 } }, when: strengthMeleeWeapon }
---

Als Bonusaktion …
```

```markdown
---
type: subclassFeature
name: Sturmzorn
origin: Domäne der Böen
class: cleric
level: 3
---

Wenn dich eine Kreatur …
```

### Völker und Spezies

Ein Volk (2014) bzw. eine Spezies (2024) beschreibt Größe, Bewegungsrate und – nach den Regeln von 2014 – die
Attributswerterhöhung; seine Merkmale sind eigene Einträge vom Typ `speciesTrait` mit dem Volk als `origin`. Unter dem
Kopf stehen Beschreibung und Angaben ohne Regelwirkung (Alter, Sprachen …).

| Feld                   | Pflicht                | Bedeutung                                                                     |
| ---------------------- | ---------------------- | ----------------------------------------------------------------------------- |
| `name`                 | ja                     | Name des Volkes, der Spezies oder Unterart                                    |
| `sizes`                | ja, außer bei Unterart | wählbare Größen, z. B. `[small]` oder `[medium, small]`                       |
| `speed`                | ja, außer bei Unterart | Bewegungsrate in Metern, z. B. `9` oder `10.5`                                |
| `parent`               | nein                   | macht den Eintrag zur Unterart dieses Volkes (`parent: Elf`); auch SRD-Völker |
| `abilityScoreIncrease` | nein                   | feste Erhöhungen, z. B. `{ dexterity: 2 }`                                    |
| `abilityScoreChoice`   | nein                   | frei wählbare Erhöhungen, z. B. `{ count: 2, amount: 1 }`                     |

```markdown
---
type: species
name: Nebelelf
parent: Elf
speed: 10.5 # optional: eine Unterart behält sonst Größe und Bewegungsrate ihres Volkes
abilityScoreIncrease: { wisdom: 1 }
---

Nebelelfen leben in den Küstenwäldern und verschwinden, wenn der Dunst aufzieht.
```

### Hintergründe

Unter dem Kopf steht die Beschreibung. Ein Hintergrundmerkmal (2014) ist ein eigener Eintrag vom Typ
`backgroundFeature` mit dem Hintergrund als `origin`.

| Feld            | Pflicht | Bedeutung                                                                                       |
| --------------- | ------- | ----------------------------------------------------------------------------------------------- |
| `name`          | ja      | Name des Hintergrunds                                                                           |
| `equipment`     | ja      | Ausrüstung als Text                                                                             |
| `skills`        | nein    | Fertigkeiten, in denen der Hintergrund Übung gibt, z. B. `[insight, religion]`                  |
| `tools`         | nein    | Übung mit Werkzeug als Text                                                                     |
| `languages`     | nein    | Sprachen als Text, z. B. „Zwei deiner Wahl“                                                     |
| `abilityScores` | nein    | 2024: die drei Attribute, z. B. `[intelligence, wisdom, charisma]`                              |
| `feat`          | nein    | 2024: Herkunftstalent; ein Zusatz in Klammern ist erlaubt („Eingeweihter der Magie (Kleriker)“) |

```markdown
---
type: background
name: Laternenträger
skills: [perception, stealth]
tools: Diebeswerkzeug
equipment: 'Wähle A oder B aus: (A) Laterne, Diebeswerkzeug, Reisekleidung und 20 GM oder (B) 50 GM'
abilityScores: [dexterity, constitution, wisdom]
feat: Wachsam
---

Du hast nachts die Gassen deiner Stadt erleuchtet und kennst jede dunkle Ecke.
```

### Gegenstände

Waffen, Rüstungen, Ausrüstung und magische Gegenstände für die Schatzkammer. Unter dem Kopf steht die Beschreibung.
Werte schreibt ihr wie in den Tabellen des Regelwerks („50 GM“, „1W8 Hieb“, „Vielseitig (1W10)“).

| Feld                    | Pflicht | Bedeutung                                                                                                            |
| ----------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| `name`                  | ja      | Name des Gegenstands                                                                                                 |
| `category`              | ja      | Art (siehe Werte unten)                                                                                              |
| `rarity`                | nein    | Seltenheit; ohne Angabe ist der Gegenstand nichtmagisch                                                              |
| `attunement`            | nein    | `true`, wenn er Einstimmung erfordert                                                                                |
| `attunementRequirement` | nein    | Wer sich einstimmen kann, z. B. „durch einen Zwerg“                                                                  |
| `cost`                  | nein    | Kosten, z. B. `50 GM`                                                                                                |
| `weight`                | nein    | Gewicht pro Stück in Kilogramm, z. B. `1.5`                                                                          |
| `bundle`                | nein    | So viele Stück werden zusammen verkauft (20 Pfeile); Standard 1                                                      |
| `charges`               | nein    | Ladungen: Höchstzahl oder ausführlich (siehe „Mechanik“ unten)                                                       |
| `bonus`                 | nein    | Magischer Bonus 1–3 auf Angriff und Schaden (Waffe) bzw. RK (Rüstung, Schild)                                        |
| `base`                  | nein    | Name oder Kennung einer Waffe oder Rüstung derselben Regelversion; der Gegenstand übernimmt deren Werte und Gewicht  |
| `weapon`                | nein    | Eigene Werte: `{ category: simple/martial, kind: melee/ranged, damage, ability, properties, mastery }` (siehe unten) |
| `armor`                 | nein    | Eigene Werte: `{ type: light/medium/heavy/shield, armorClass, strength, stealthDisadvantage }`                       |
| `container`             | nein    | Behälter: `{ capacity: 15, weightless: false }`; `weightless: true`, wenn der Inhalt nicht zur Traglast zählt        |

```markdown
---
type: item
name: Hammer der Bergfeste
category: weapon
rarity: uncommon
attunement: true
attunementRequirement: durch einen Zwerg
base: Kriegshammer
charges: 3
---

Einmal pro langer Rast kannst du eine Ladung verbrauchen, um …
```

Bei eigenen Waffenwerten (`weapon`) gilt:

- `damage` wie im Regelwerk, z. B. `1W8 Hieb`; Zusatzschaden mit `+`: `1W8 Hieb + 1W4 Gift`. Nur der erste Teil bekommt
  den Attributsmodifikator. Schadensarten: Hieb, Stich, Wucht, Säure, Kälte, Feuer, Energie, Blitz, Nekrotisch, Gift,
  Psychisch, Gleißend, Schall (auch „Giftschaden“). `−` heißt kein Schaden (Netz).
- `ability` (optional) stellt das Angriffsattribut fest ein, z. B. `ability: wisdom` (Werte siehe „Attribute“ unten).
  Ohne Angabe gilt die Regel: Finesse nimmt das bessere von Stärke und Geschicklichkeit, Fernkampf Geschicklichkeit,
  sonst Stärke.
- `properties` wie im Regelwerk, durch Komma getrennt; zusätzlich gibt es `Pakt der Klinge` – wie Finesse, nur darf
  auch Charisma zählen.

```markdown
---
type: item
name: Schlangenzahn
category: weapon
rarity: rare
weapon: { category: martial, kind: melee, damage: 1W6 Stich + 1W4 Gift, properties: 'Finesse, Leicht' }
---

Das Gift tropft von der Klinge.
```

Magische Waffen und Rüstungen ohne `base` und ohne eigene Werte (wie „Waffe, +1“ im SRD) bekommen ihre Grundwaffe bzw.
-rüstung erst beim Hinzufügen ins Inventar.

#### Mechanik: Ladungen, Eigenschaften, Sorten

Ohne diese Felder ist ein Gegenstand Text mit Werten. Ladungen und Vorräte hängen am einzelnen Exemplar im Inventar:
Zwei gleiche Zauberstäbe haben getrennte Ladungen.

| Feld              | Beispiel                                                                    | Bedeutung                                                                                              |
| ----------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `charges`         | `7`                                                                         | Sieben Ladungen, voll beim Hinzufügen, ohne Aufladen                                                   |
|                   | `{ maximum: 7, recharge: { amount: 1W6+1 } }`                               | Lädt im Morgengrauen (mit der langen Rast) auf; den Wurf tippt man im Rast-Dialog ein                  |
|                   | `{ maximum: 9, start: 1W8+1 }`                                              | Startbestand gewürfelt und beim Hinzufügen eingetippt; `start: empty` beginnt leer                     |
|                   | `{ maximum: 20, start: empty, gainOnDamage: 2 }`                            | Nach erlittenem Schaden ein Angebot, die Hälfte (Teiler 2) als Ladungen zu sammeln                     |
| `effects`         | `[{ armorClass: 2, when: noArmorNoShield }]`                                | Wirkt angelegt und, wenn verlangt, eingestimmt; Werte wie bei Fähigkeiten, ohne `per`                  |
|                   | `[{ weaponDamage: 2, when: bow }]`                                          | Nur für Bögen; `when: thisWeapon` gilt nur für Angriffe mit dieser Waffe                               |
| `toggles`         | `[{ apply: { weaponDice: { dice: 2W6, type: fire, when: thisWeapon } } }]`  | Schalter wie bei Fähigkeiten, je Exemplar; Ablegen schaltet ihn aus                                    |
| `grants`          | `{ savingThrows: [dexterity], skills: [perception], weapons: [Langbogen] }` | Übung, solange der Gegenstand wirkt; `weapons` wie im Klassentext                                      |
| `powers`          | siehe unten                                                                 | Eigenschaften zum Benutzen, jede mit eigenen Kosten und auf Wunsch eigenem Vorrat                      |
| `variants`        | `[{ name: Feuer, effects: [{ resistance: fire }] }, { name: Kälte, … }]`    | Sorten (mindestens zwei); eine wird beim Hinzufügen gewählt, ihre Werte und `powers` kommen dazu       |
| `spellScroll`     | `true`                                                                      | Zauber und Grad wählt man beim Hinzufügen; SG und Angriff folgen dem Grad, Wirken verbraucht die Rolle |
| `unhinderedArmor` | `true`                                                                      | Die Grundrüstung verliert Nachteil beim Schleichen und Stärkevoraussetzung (Mithral)                   |

Jede Eigenschaft in `powers` hat einen `name` (innerhalb des Gegenstands eindeutig) und höchstens eins von:

- `spell: Wunden heilen` – wirkt den Zauber ohne Zauberplatz; optional `level`, `saveDc`, `attackBonus`, wenn der
  Gegenstand feste Werte nennt.
- `actions: […]` – Wirkungen wie bei Zaubern; dazu `heal: spentCharges` oder `temporaryHitPoints: spentCharges` für so
  viel, wie eben an Ladungen verbraucht wurde.
- `adjustment: { abilityScore: { ability: constitution, value: 2, maximum: 22 } }` – dauerhaft als eigene Anpassung am
  Charakter (Handbücher).

Ohne alles zählt Benutzen nur die Kosten, die Wirkung bleibt Text (etwa ein Angriff auf Gegner). Dazu:

- `cost`: `free` (Standard), `consume` (verbraucht ein Stück), `all` (alle Ladungen), eine Zahl (so viele Ladungen),
  `{ charges: 1, perLevelAbove: 1, maxLevel: 4 }` (eine Ladung mehr je Grad bis Grad 4) oder `{ min: 1, max: 3 }`
  (Ladungszahl beim Benutzen wählen).
- `uses: { count: 1, recharge: dawn }` – eigener Vorrat ohne Ladungen; `recharge`: `shortRest`, `longRest`, `dawn`.

```markdown
---
type: item
name: Seelenamulett
category: wondrous
rarity: rare
charges: { maximum: 20, start: empty, gainOnDamage: 2 }
powers:
  - name: Freisetzen
    cost: all
    uses: { count: 1, recharge: longRest }
    actions: [{ targets: { self: true }, temporaryHitPoints: spentCharges }]
---

Erleidest du Schaden, kannst du als Reaktion die Hälfte davon als Punkte sammeln …
```

```markdown
---
type: item
name: Stab der Morgenröte
category: staff
rarity: rare
attunement: true
charges: { maximum: 10, recharge: { amount: 1W6+4 } }
powers:
  - { name: Wunden heilen, spell: Wunden heilen, cost: { charges: 1, perLevelAbove: 1, maxLevel: 4 } }
  - { name: Sonnenstrahl, spell: Sonnenstrahl, saveDc: 15, cost: 5 }
---

…
```

### Wertekästen

Der Kopf nennt nur `type: monster` und `name`; der Wertekasten steht darunter in der Schreibweise des SRD, jede Angabe
als eigener Absatz. Pflicht sind Typzeile, Rüstungsklasse, Trefferpunkte mit Würfeln, Bewegungsrate, Attribute, Sinne mit
Passiver Wahrnehmung, Sprachen (`−` für keine) und Herausforderungsgrad mit EP. Nach `---` folgt freier Text.

```markdown
---
type: monster
name: Nebelwolf
scaling: { class: ranger, hitPoints: 5, hitPointsPerLevel: 5 } # optional
---

Mittelgroßes Tier, gesinnungslos

Rüstungsklasse 15 (natürliche Rüstung)

Trefferpunkte 20 (3W8)

Bewegungsrate 12 m, Klettern 12 m

STR GES KON INT WEI CHA

14 (+2) 14 (+2) 15 (+2) 8 (−1) 14 (+2) 11 (+0)

Rettungswürfe Str +4, Ges +4

Sinne Dunkelsicht 18 m, Passive Wahrnehmung 12

Sprachen −

Herausforderungsgrad 0 (0 EP)

**Witterung:** Text des Merkmals.

**Aktionen**

**Biss:** Nahkampfwaffenangriff: +4 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 8 (1W8+4) Hiebschaden.
```

Mit `scaling` wächst das Wesen mit dem, der es ruft: TP = `hitPoints` + Klassenstufe × `hitPointsPerLevel`. Schreibt den
Kasten für Übungsbonus +2. Was der Beschwörer darüber hat, kommt auf RK, alle Rettungswürfe und den Schaden; für den
Angriff und jedes „SG 12“ im Text gelten sein Zauberangriff und Zauber-SG. Als Tiergestalt und über Beschwörungen nach
Herausforderungsgrad sind solche Wesen nicht wählbar. Ein Merkmal ruft sie mit `actions`: `summon`.

### Werte

| Feld                    | Werte                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `school`                | `abjuration` Bannmagie, `conjuration` Beschwörung, `divination` Erkenntnis, `enchantment` Verzauberung, `evocation` Hervorrufung, `illusion` Illusion, `necromancy` Nekromantie, `transmutation` Verwandlung                                                                                                                                                                                                                                                                    |
| `class`                 | `barbarian` Barbar, `bard` Barde, `cleric` Kleriker, `druid` Druide, `fighter` Kämpfer, `monk` Mönch, `paladin` Paladin, `ranger` Waldläufer, `rogue` Schurke, `sorcerer` Zauberer, `warlock` Hexenmeister, `wizard` Magier (bei `classes` nur die zauberwirkenden)                                                                                                                                                                                                             |
| `category`              | `origin` Herkunft, `general` Allgemein, `fightingStyle` Kampfstil, `epicBoon` Epische Gabe                                                                                                                                                                                                                                                                                                                                                                                      |
| `category` (Gegenstand) | `weapon` Waffe, `armor` Rüstung, `gear` Ausrüstung, `tool` Werkzeug, `potion` Trank, `ring` Ring, `rod` Zepter, `scroll` Schriftrolle, `staff` Stab, `wand` Zauberstab, `wondrous` Wundersamer Gegenstand                                                                                                                                                                                                                                                                       |
| `rarity`                | `common` gewöhnlich, `uncommon` ungewöhnlich, `rare` selten, `veryRare` sehr selten, `legendary` legendär, `artifact` Artefakt, `varies` Seltenheit variiert                                                                                                                                                                                                                                                                                                                    |
| `sizes`                 | `tiny` Winzig, `small` Klein, `medium` Mittelgroß, `large` Groß, `huge` Riesig, `gargantuan` Gigantisch                                                                                                                                                                                                                                                                                                                                                                         |
| Attribute               | `strength` Stärke, `dexterity` Geschicklichkeit, `constitution` Konstitution, `intelligence` Intelligenz, `wisdom` Weisheit, `charisma` Charisma                                                                                                                                                                                                                                                                                                                                |
| `skills`                | `acrobatics` Akrobatik, `animalHandling` Mit Tieren umgehen, `arcana` Arkane Kunde, `athletics` Athletik, `deception` Täuschen, `history` Geschichte, `insight` Motiv erkennen, `intimidation` Einschüchtern, `investigation` Nachforschungen, `medicine` Heilkunde, `nature` Naturkunde, `perception` Wahrnehmung, `performance` Auftreten, `persuasion` Überzeugen, `religion` Religion, `sleightOfHand` Fingerfertigkeit, `stealth` Heimlichkeit, `survival` Überlebenskunst |

## Kennungen und SRD

Die Kennung (URL) eines Eintrags ergibt sich aus dem Namen, bei Fähigkeiten außer Talenten aus Gruppe und Name
(„domaene-der-boeen-sturmzorn“). `replaces` gilt für alle Arten von Einträgen.

- **Gleiche Kennung und Regelversion wie ein SRD-Eintrag:** Der Paketeintrag **ersetzt** den SRD-Text. So könnt ihr
  etwa einen Zauber in der Buchfassung hinterlegen.
- **Anderer Name als im SRD:** Mit dem Feld `replaces` tritt ein Eintrag an die Stelle eines SRD-Eintrags derselben
  Regelversion, der anders heißt; der SRD-Eintrag verschwindet. Anzugeben ist dessen Kennung aus der URL, bei Zaubern
  und Talenten genügt auch der Name. `content:check` meldet Kennungen, die es nicht gibt.

  ```yaml
  name: Schauriger Strahl
  replaces: unheimlicher-strahl # SRD 5.1 nennt den Zaubertrick „Unheimlicher Strahl“
  ```

- **Gleiche Kennung in zwei Paketen** (gleiche Regelversion): Der erste Eintrag gilt (Pakete alphabetisch), der zweite
  wird gemeldet und übersprungen.

## Prüfen

```bash
pnpm content:check ../dnd-inhalte
```

Nennt pro Paket, was es enthält, und jede fehlerhafte Datei mit Feld und Grund; mit Fehlern endet der Befehl mit
Exit-Code 1 (praktisch auch als CI im privaten Repository).

## Hochladen

Die Pakete liegen in der Datenbank der Instanz, nicht auf dem Server: Auf Vercel gibt es zur Laufzeit keinen Ordner, und
so funktionieren alle Wege gleich (docs/deployment.md).

```bash
pnpm content:push ../dnd-inhalte
```

- Prüft zuerst wie `content:check` und lädt **nur ohne Fehler** hoch.
- Ersetzt **alle** Pakete der Instanz durch die des Ordners: Ein Paket, das im Ordner fehlt, verschwindet aus der App.
- Ziel ist die Datenbank aus `DATABASE_URL`, in der Entwicklung aus `apps/web/.env.local`. Für eine andere Instanz die
  Adresse davor setzen:
  - **Vercel/Neon:** `DATABASE_URL='postgres://…' pnpm content:push ../dnd-inhalte` mit der Adresse aus dem
    Neon-Dashboard (oder `vercel env pull`).
  - **Docker:** compose gibt die Datenbank auf `127.0.0.1:5432` des Servers frei, z. B. per SSH-Tunnel
    `ssh -L 5432:127.0.0.1:5432 server` und dann die Adresse mit Benutzer und Passwort aus `.env`.
  - **LXC:** wie Docker, mit den Zugangsdaten aus `/etc/companion/companion.env`.
- Die App fragt höchstens alle 30 Sekunden nach einem neuen Stand; ein Neustart ist nicht nötig. Die Tabelle muss
  existieren, eine frische Datenbank also vorher migrieren (`pnpm db:migrate` oder einmal die App starten).

Fehlerhafte Dateien kommen gar nicht erst in die Datenbank. Meldet die App beim Lesen trotzdem etwas (etwa nach einem
Update, das ein Feld strenger prüft), überspringt sie nur die betroffenen Dateien und schreibt die Meldungen ins Log.

## Grenzen

Neue Klassen (z. B. Magieschmied) können Pakete noch nicht enthalten, weil die App bisher nur die zwölf Klassen des SRD
kennt. Unterklassen, Optionen, Völker/Spezies samt Unterarten, Hintergründe, Talente und Gegenstände gehen bereits.
Bei Gegenständen bleiben Text: Zerstörungswurf nach der letzten Ladung, Abklingzeiten in Tagen, Nachteil für Angriffe
gegen den Träger, Schadensverringerung als Reaktion und Zauberspeicher.
