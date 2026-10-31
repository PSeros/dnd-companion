# SRD 5.1 – offizielle deutsche Fassung

`srd51-de.md` ist der Text des offiziellen **Systemreferenzdokuments 5.1 (deutsch)** von Wizards of the Coast,
lizenziert unter CC-BY-4.0 (Pflichthinweis in der App unter `/legal/attribution`).

Erzeugt mit dem strukturierten Extraktor (braucht poppler `pdftohtml`):

```bash
curl -L -o /tmp/SRD_CC_v5.1_DE.pdf https://media.dndbeyond.com/compendium-images/srd/5.1/SRD_CC_v5.1_DE.pdf
pnpm content:extract /tmp/SRD_CC_v5.1_DE.pdf packages/content/sources/srd51-de/srd51-de.md
pnpm content:generate
```

Format: Überschriften als `#`-Zeilen (Ebene nach Schriftgröße), fett gesetzte Einleitungen als `**Name:**`,
Tabellen als Markdown, Absätze durch Leerzeilen getrennt. Werteblöcke (Monster) erkennt der Extraktor an ihrer Schrift;
folgt auf einen Werteblock Hintergrundtext, trennt ihn eine Zeile `---` ab. Die Parser in `packages/content/src/srd51`
lesen diese Datei; Tabellen, die der Extraktor nicht sauber zerlegt, stehen kuratiert in `src/srd51/curatedTables.ts`.
