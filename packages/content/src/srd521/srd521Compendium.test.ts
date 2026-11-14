import { readFileSync } from 'node:fs';
import { CHARACTER_CLASSES, CONDITION_KEYS, SPELLCASTING_CLASSES } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { itemCreatureNames, itemSpellNames } from '../items/itemMechanics';
import { summonedCreatures } from '../spells/spellMechanics';
import { SRD521_ITEM_MECHANICS } from './itemMechanics';
import { SRD521_SPELL_MECHANICS } from './spellMechanics';
import { buildSrd521Compendium } from './srd521Compendium';

const SOURCE = readFileSync(new URL('../../sources/srd521-de/srd521-de.md', import.meta.url), 'utf8');

describe('buildSrd521Compendium (gesamtes deutsches SRD 5.2.1)', () => {
  const compendium = buildSrd521Compendium(SOURCE);
  const spell = (name: string) => compendium.spells.find((candidate) => candidate.name === name);
  const feature = (id: string) => compendium.features.find((candidate) => candidate.id === id);

  it('findet jede kuratierte Mechanik und jede beschwörbare Kreatur', () => {
    const names = new Set(compendium.monsters.map(({ name }) => name));

    expect([
      Object.keys(SRD521_SPELL_MECHANICS).filter((name) => spell(name) === undefined),
      summonedCreatures(SRD521_SPELL_MECHANICS).filter((name) => !names.has(name)),
    ]).toEqual([[], []]);
  });

  it('enthält alle 339 Zauber mit eindeutigen Kennungen und Klassen', () => {
    expect(compendium.spells).toHaveLength(339);
    expect(new Set(compendium.spells.map((candidate) => candidate.id)).size).toBe(339);
    expect(compendium.spells.filter((candidate) => candidate.classes.length === 0)).toEqual([]);
  });

  it('liest Feuerball nach den Regeln von 2024', () => {
    expect(spell('Feuerball')).toMatchObject({
      id: '2024:feuerball',
      edition: '2024',
      level: 3,
      school: 'evocation',
      castingTime: 'Aktion',
      range: '45 Meter',
      classes: ['wizard', 'sorcerer'],
      higherLevels: 'Für jeden Zauberplatzgrad über dem 3. wird der Schaden um 1W6 erhöht.',
    });
  });

  it('erkennt Rituale am Zeitaufwand und Verbesserungen von Zaubertricks', () => {
    expect(spell('Alarm')).toMatchObject({ ritual: true, castingTime: '1 Minute oder Ritual' });
    expect(spell('Feuerpfeil')?.higherLevels).toMatch(/1W10/);
  });

  it('kennt Zauber jeder Klasse und jedes Grades', () => {
    for (const spellcastingClass of SPELLCASTING_CLASSES) {
      expect(compendium.spells.some((candidate) => candidate.classes.includes(spellcastingClass))).toBe(true);
    }
    expect(new Set(compendium.spells.map((candidate) => candidate.level))).toEqual(
      new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    );
  });

  it('setzt verschachtelte Tabellen als saubere Markdown-Tabellen', () => {
    expect(spell('Teleportieren')?.description).toContain('| Sehr vertraut | 1–5 | 6–13 | 14–24 | 25–100 |');
    expect(spell('Wetterkontrolle')?.description).toContain('**Wind**\n\n| Stufe | Bedingung |');
  });

  it('enthält alle 15 Zustände in der Fassung von 2024', () => {
    expect(compendium.conditions.map((condition) => condition.key).sort()).toEqual([...CONDITION_KEYS].sort());
    const exhaustion = compendium.conditions.find((condition) => condition.key === 'exhaustion');
    expect(exhaustion?.description).toContain('doppelter Höhe deiner Erschöpfungsstufen');
  });

  it('liest Klassenmerkmale mit Stufe aus der Überschrift, ohne die Klassentabelle', () => {
    expect(feature('2024:barbar-kampfrausch')).toMatchObject({
      kind: 'classFeature',
      level: 1,
      characterClass: 'barbarian',
    });
    expect(feature('2024:barbar-kampfrausch')?.description).not.toContain('Übungsbonus');
    expect(feature('2024:pfad-des-berserkers-raserei')).toMatchObject({ kind: 'subclassFeature', level: 3 });
  });

  it('liest Talente mit Kategorie und Voraussetzung', () => {
    expect(feature('2024:wachsam')).toMatchObject({ featCategory: 'origin', prerequisite: null });
    expect(feature('2024:ringer')).toMatchObject({
      featCategory: 'general',
      prerequisite: 'min. 4. Stufe, min. Stärke oder Geschicklichkeit 13',
    });
    expect(compendium.features.filter((candidate) => candidate.kind === 'feat')).toHaveLength(17);
  });

  it('liest Unterklassen vollständig, auch wenn ihre Überschrift unter einer Tabelle der Nachbarspalte steht', () => {
    const names = (origin: string) =>
      compendium.features.filter((candidate) => candidate.origin === origin).map((candidate) => candidate.name);

    expect(names('Schwur der Hingabe')).toEqual([
      'Heilige Waffe',
      'Schwurzauber der Hingabe',
      'Aura der Hingabe',
      'Schützendes Niederstrecken',
      'Heiliger Nimbus',
    ]);
    expect(names('Unhold-Schutzherr')).toHaveLength(5);
  });

  it('ordnet Speziesmerkmale ihrer Spezies zu und liest Tabellenköpfe nicht als Merkmal', () => {
    expect(feature('2024:zwerg-dunkelsicht')?.species).toBe('Zwerg');
    expect(feature('2024:tiefling-erbe')).toBeUndefined();
    expect(feature('2024:tiefling-unholdisches-erbe')?.description).toContain('| Abyssisch |');
  });

  it('liest Speziesmerkmale und Anrufungen mit eindeutigen Kennungen', () => {
    const ids = compendium.features.map((candidate) => candidate.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(feature('2024:zwerg-dunkelsicht')?.kind).toBe('speciesTrait');
    expect(feature('2024:schauerliche-anrufung-aufsteigender-schritt')).toMatchObject({
      level: 5,
      characterClass: 'warlock',
    });
  });

  it('liest alle zwölf Klassen aus ihren Hauptmerkmalen, auch wenn Tabellenzeilen umbrechen', () => {
    const entry = (key: string) => compendium.classes.find((candidate) => candidate.key === key);

    expect(compendium.classes.map((candidate) => candidate.key).sort()).toEqual([...CHARACTER_CLASSES].sort());
    expect(entry('rogue')).toMatchObject({
      id: '2024:schurke',
      hitDie: 8,
      primaryAbilities: ['dexterity'],
      savingThrows: ['dexterity', 'intelligence'],
      weaponProficiencies: 'Einfache Waffen und Kriegswaffen mit der Eigenschaft Finesse oder Leicht',
      toolProficiencies: 'Diebeswerkzeug',
      subclassLevel: 3,
    });
    expect(entry('bard')?.skillChoice.count).toBe(3);
    expect(entry('monk')?.armorTraining).toBeNull();
  });

  it('kennt Zauberwirken und kürzt die Zauberplatz-Spalten der Klassentabelle auf den Grad', () => {
    const paladin = compendium.classes.find((candidate) => candidate.key === 'paladin');

    expect(paladin?.spellcasting).toEqual({ ability: 'charisma', progression: 'half' });
    expect(paladin?.table.columns).toEqual([
      'Übungsbonus',
      'Klassenmerkmale',
      'Göttliche Macht fokussieren',
      'Vorbereitete Zauber',
      '1',
      '2',
      '3',
      '4',
      '5',
    ]);
  });

  it('kuratiert Ressourcen nur auf vorhandene Spalten und führt alle Zauber als vorbereitet', () => {
    const entry = (key: string) => compendium.classes.find((candidate) => candidate.key === key);
    const columnsUsed = compendium.classes.flatMap((characterClass) =>
      characterClass.resources.flatMap((resource) =>
        resource.uses.kind === 'column' ? [characterClass.table.columns.includes(resource.uses.column)] : [],
      ),
    );

    expect(columnsUsed.every(Boolean)).toBe(true);
    expect(entry('bard')?.spellPreparation).toEqual({
      mode: 'prepared',
      spells: { kind: 'column', column: 'Vorbereitete Zauber' },
      cantripsColumn: 'Zaubertricks',
    });
    expect(entry('wizard')?.spellPreparation?.mode).toBe('spellbook');
  });

  it('liest neun Spezies mit wählbarer Größe und ohne Attributswerterhöhung', () => {
    const entry = (name: string) => compendium.species.find((candidate) => candidate.name === name);

    expect(compendium.species).toHaveLength(9);
    expect(entry('Mensch')).toMatchObject({ sizes: ['medium', 'small'], speed: 9, abilityScoreIncrease: null });
    expect(entry('Goliath')?.speed).toBe(10.5);
  });

  it('liest vier Hintergründe mit Attributen und Herkunftstalent', () => {
    const acolyte = compendium.backgrounds.find((candidate) => candidate.name === 'Akolyth');

    expect(compendium.backgrounds).toHaveLength(4);
    expect(acolyte).toMatchObject({
      abilityScores: ['intelligence', 'wisdom', 'charisma'],
      feat: 'Eingeweihter der Magie (Kleriker)',
      skillProficiencies: ['insight', 'religion'],
      toolProficiencies: 'Kalligrafiewerkzeug',
    });
  });

  describe('Gegenstände', () => {
    const item = (name: string) => compendium.items.find((candidate) => candidate.name === name);

    it('kennt jeden kuratierten Gegenstand, jeden Zauber, den er wirkt, und jedes Wesen, das er ruft', () => {
      const slugs = new Set(compendium.items.map(({ slug }) => slug));
      // Wie in den erzeugten Datenmodulen: Umlaute zusammengesetzt
      const spells = new Set(compendium.spells.map(({ name }) => name.normalize('NFC')));
      const monsters = new Set(compendium.monsters.map(({ name }) => name));

      expect([
        Object.keys(SRD521_ITEM_MECHANICS).filter((slug) => !slugs.has(slug)),
        itemSpellNames(SRD521_ITEM_MECHANICS).filter((name) => !spells.has(name)),
        itemCreatureNames(SRD521_ITEM_MECHANICS).filter((name) => !monsters.has(name)),
      ]).toEqual([[], [], []]);
    });

    it('enthält Ausrüstung und magische Gegenstände mit eindeutigen Kennungen', () => {
      expect(compendium.items).toHaveLength(448);
      expect(new Set(compendium.items.map((candidate) => candidate.id)).size).toBe(448);
    });

    it('liest Waffen mit Meisterschaft und erklärt sie', () => {
      expect(item('Langschwert')).toMatchObject({
        weapon: { mastery: 'Auslaugen', properties: ['versatile'] },
        description: expect.stringContaining('**Meisterschaft – Auslaugen:**'),
      });
    });

    it('liest Feuerwaffen mit Reichweite', () => {
      expect(item('Pistole')?.weapon?.range).toEqual({ normal: 9, long: 27 });
    });

    it('macht aus „Schild +1, +2 oder +3“ Schilde mit Bonus', () => {
      expect(item('Schild +2')).toMatchObject({ bonus: 2, armor: { type: 'shield', armorClass: 2 } });
    });

    it('liest den Bonus auf die Rüstungsklasse und nimmt die Ritterrüstung als Grundrüstung', () => {
      expect([item('Dämonenrüstung')?.bonus, item('Zwergische Ritterrüstung')]).toMatchObject([
        1,
        { bonus: 2, armor: { type: 'heavy', armorClass: 18 } },
      ]);
    });

    it('setzt zerlegte Umlaute vor der Kennung zusammen und liest Ladungen mit Aufladen', () => {
      expect(item('Geflügelte Stiefel')).toMatchObject({
        slug: 'gefluegelte-stiefel',
        charges: { maximum: 4, recharge: { on: 'dawn', amount: { dice: '1W4' } }, start: 'full' },
      });
    });

    it('liest Werkzeug mit Beschreibung', () => {
      expect(item('Diebeswerkzeug')).toMatchObject({
        category: 'tool',
        weight: 0.5,
        description: expect.stringContaining('Ein Schloss knacken (SG 15) oder eine Falle entschärfen'),
      });
    });

    it('löst jeden Paketinhalt zu einem Gegenstand auf', () => {
      const slugs = new Set(compendium.items.map((candidate) => candidate.slug));
      const missing = compendium.items.flatMap((pack) => pack.contents.filter((content) => !slugs.has(content.slug)));

      expect(missing).toEqual([]);
      expect(item('Entdeckerausrüstung')?.weight).toBe(27.5);
    });
  });

  describe('Monster', () => {
    const monster = (name: string) => compendium.monsters.find((candidate) => candidate.name === name);

    it('enthält Monster und Tiere mit eindeutigen Kennungen', () => {
      expect(compendium.monsters).toHaveLength(330);
      expect(new Set(compendium.monsters.map((candidate) => candidate.id)).size).toBe(330);
    });

    it('liest den Wertekasten des Wolfs mit Initiative und Übungsbonus', () => {
      expect(monster('Wolf')).toMatchObject({
        id: '2024:wolf',
        edition: '2024',
        armorClass: 12,
        armorClassNote: null,
        hitPoints: 11,
        initiative: 2,
        abilities: { strength: 14, dexterity: 15, constitution: 12, intelligence: 3, wisdom: 12, charisma: 6 },
        senses: 'Dunkelsicht 18 m',
        passivePerception: 15,
        challengeRating: 0.25,
        experience: 50,
        proficiencyBonus: 2,
      });
      expect(monster('Wolf')?.traits.map((trait) => trait.name)).toEqual(['Rudeltaktik']);
    });

    it('liest Rettungswürfe aus der Attributstabelle und EP im Hort', () => {
      expect(monster('Aboleth')).toMatchObject({
        savingThrows: { strength: 5, dexterity: 3, constitution: 6, intelligence: 8, wisdom: 6, charisma: 4 },
        experience: 5900,
        lairExperience: 7200,
        proficiencyBonus: 4,
      });
    });

    it('teilt Immunitäten in Schadensarten und Zustände', () => {
      expect(monster('Solar')).toMatchObject({
        immunities: 'Gift, Gleißend',
        conditionImmunities: 'Bezaubert, Erschöpft, Verängstigt, Vergiftet',
        hover: true,
        speeds: { walk: 15, fly: 45 },
      });
    });

    it('liest Angriffe mit mehreren Schadensarten', () => {
      expect(monster('Solar')?.actions.find((action) => action.name === 'Fliegendes Schwert')?.attack).toEqual({
        kind: 'meleeOrRanged',
        attackBonus: 15,
        reach: '3 m oder Reichweite 36 m',
        damage: [
          { average: 22, dice: '4W6+8', type: 'slashing' },
          { average: 36, dice: '8W8', type: 'radiant' },
        ],
      });
    });

    it('hängt fett eingeleitete Zauberlisten an das Zauberwirken an', () => {
      expect(monster('Solar')?.actions.map((action) => action.name)).toEqual([
        'Mehrfachangriff',
        'Fliegendes Schwert',
        'Bogen des Tötens',
        'Zauberwirken',
      ]);
      expect(monster('Solar')?.actions.at(-1)?.description).toContain('- **Beliebig oft:** Gutes und Böses entdecken');
    });

    it('liest Schwärme mit der Größe ihrer Kreaturen', () => {
      expect(monster('Rattenschwarm')).toMatchObject({ sizes: ['medium'], swarmOf: 'tiny', hitDice: '4W8-4' });
    });

    it('ergänzt das fehlende Vorzeichen beim jungen weißen Drachen', () => {
      expect(monster('Junger weißer Drache')?.savingThrows.intelligence).toBe(-2);
    });
  });
});
