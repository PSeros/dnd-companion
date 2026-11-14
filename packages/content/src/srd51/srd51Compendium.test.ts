import { readFileSync } from 'node:fs';
import { CHARACTER_CLASSES, CONDITION_KEYS, SPELLCASTING_CLASSES } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { itemCreatureNames, itemSpellNames } from '../items/itemMechanics';
import { summonedCreatures } from '../spells/spellMechanics';
import { SRD51_ITEM_MECHANICS } from './itemMechanics';
import { SRD51_SPELL_MECHANICS } from './spellMechanics';
import { buildSrd51Compendium } from './srd51Compendium';

const SOURCE = readFileSync(new URL('../../sources/srd51-de/srd51-de.md', import.meta.url), 'utf8');

describe('buildSrd51Compendium (gesamtes deutsches SRD 5.1)', () => {
  const compendium = buildSrd51Compendium(SOURCE);
  const spell = (name: string) => compendium.spells.find((candidate) => candidate.name === name);

  it('enthält alle 319 Zauber mit eindeutigen Kennungen', () => {
    expect(compendium.spells).toHaveLength(319);
    expect(new Set(compendium.spells.map((candidate) => candidate.id)).size).toBe(319);
  });

  it('ordnet jedem Zauber mindestens eine Klasse zu und lässt keinen Listeneintrag übrig', () => {
    expect(compendium.spells.filter((candidate) => candidate.classes.length === 0).map((c) => c.name)).toEqual([]);
    expect(compendium.unmatchedSpellListNames).toEqual([]);
  });

  it('kennt jeden Zauber der kuratierten Mechanik und gibt Segnen seine Wirkung', () => {
    expect(Object.keys(SRD51_SPELL_MECHANICS).filter((name) => spell(name) === undefined)).toEqual([]);
    expect(spell('Segnen')?.mechanics.actions).toHaveLength(1);
  });

  it('findet jede beschwörbare Kreatur im Bestiarium', () => {
    const names = new Set(compendium.monsters.map(({ name }) => name));

    expect(summonedCreatures(SRD51_SPELL_MECHANICS).filter((name) => !names.has(name))).toEqual([]);
  });

  it('liest Feuerball wie im Regelwerk', () => {
    expect(spell('Feuerball')).toMatchObject({
      id: '2014:feuerball',
      level: 3,
      school: 'evocation',
      range: '45 m',
      classes: ['wizard', 'sorcerer'],
      higherLevels: expect.stringMatching(/^Wirkst du diesen Zauber/),
    });
  });

  it('kennt Zauber jeder Klasse und jedes Grades', () => {
    for (const spellcastingClass of SPELLCASTING_CLASSES) {
      expect(compendium.spells.some((candidate) => candidate.classes.includes(spellcastingClass))).toBe(true);
    }
    expect(new Set(compendium.spells.map((candidate) => candidate.level))).toEqual(
      new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    );
  });

  it('setzt Tabellen in Zaubern und Zuständen als Markdown-Tabellen', () => {
    expect(spell('Teleportieren')?.description).toContain('| Beiläufig gesehen | 1–33 | 34–43 | 44–53 | 54–100 |');
    expect(spell('Wetterkontrolle')?.description).toContain('**Temperatur**\n\n| Stufe | Bedingung |');
    expect(spell('Wiedergeburt')?.description).toContain('| 97–100 | Waldgnom |');
    const exhaustion = compendium.conditions.find((condition) => condition.key === 'exhaustion');
    expect(exhaustion?.description).toContain('| 6 | Tod |');
  });

  it('hebt Optionen innerhalb eines Zaubers als fette Einleitung hervor', () => {
    expect(spell('Vergrößern/Verkleinern')?.description).toContain('**Vergrößern:** Die Größe des Ziels');
  });

  it('liest Klassen-, Unterklassen- und Volksmerkmale mit eindeutigen Kennungen', () => {
    const ids = compendium.features.map((feature) => feature.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(compendium.features.find((feature) => feature.id === '2014:barbar-kampfrausch')).toMatchObject({
      kind: 'classFeature',
      characterClass: 'barbarian',
      level: 1,
    });
    expect(compendium.features.find((feature) => feature.id === '2014:pfad-des-berserkers-raserei')?.level).toBe(3);
    expect(compendium.features.find((feature) => feature.id === '2014:zwerg-dunkelsicht')?.kind).toBe('speciesTrait');
    expect(compendium.features.find((feature) => feature.id === '2014:ringer')?.prerequisite).toBe(
      'Mindestens Stärke 13',
    );
  });

  it('ordnet Merkmale einer Unterart ihrem Volk zu und nennt Völker in der Einzahl', () => {
    const feature = (id: string) => compendium.features.find((candidate) => candidate.id === id);

    expect(feature('2014:hochelf-zaubertrick')).toMatchObject({ origin: 'Hochelf', species: 'Elf' });
    expect(feature('2014:drachenbluetiger-odemwaffe')?.species).toBe('Drachenblütiger');
  });

  it('führt Metamagie-Optionen und Paktgaben als eigene Fähigkeiten', () => {
    const feature = (id: string) => compendium.features.find((candidate) => candidate.id === id);

    expect(feature('2014:metamagie-gespiegelter-zauber')).toMatchObject({
      origin: 'Metamagie',
      characterClass: 'sorcerer',
      level: 3,
    });
    expect(feature('2014:zauberer-metamagie')?.description).toContain('- Gespiegelter Zauber');
    expect(feature('2014:zauberer-metamagie')?.description).not.toContain('zweite Kreatur');
    expect(feature('2014:segen-des-pakts-pakt-der-klinge')?.origin).toBe('Segen des Pakts');
  });

  it('kennt Merkmale jeder Klasse und gibt jedem Klassen- und Unterklassenmerkmal eine Stufe', () => {
    const classFeatures = compendium.features.filter(
      (feature) =>
        (feature.kind === 'classFeature' || feature.kind === 'subclassFeature') &&
        feature.origin !== 'Schauerliche Anrufung',
    );

    expect(new Set(classFeatures.map((feature) => feature.characterClass)).size).toBe(12);
    expect(classFeatures.filter((feature) => feature.level === null).map((feature) => feature.name)).toEqual([]);
  });

  it('teilt die Kampfstile in eigene Optionen, aus denen jede Klasse ihre Liste wählt', () => {
    const paladin = compendium.features.find((feature) => feature.origin === 'Paladin' && feature.name === 'Kampfstil');

    expect([
      compendium.features.filter((feature) => feature.origin === 'Kampfstil').map((feature) => feature.name),
      paladin?.choice?.source,
    ]).toEqual([
      ['Bogenschießen', 'Duellieren', 'Kampf mit großen Waffen', 'Leibwache', 'Verteidigung', 'Zwei-Waffen-Kampf'],
      {
        kind: 'options',
        origin: 'Kampfstil',
        names: ['Duellieren', 'Kampf mit großen Waffen', 'Leibwache', 'Verteidigung'],
      },
    ]);
  });

  it('enthält alle 15 Zustände', () => {
    expect(compendium.conditions.map((condition) => condition.key).sort()).toEqual([...CONDITION_KEYS].sort());
  });

  it('liest alle zwölf Klassen mit Trefferwürfel, Übungen und Klassentabelle', () => {
    const barbarian = compendium.classes.find((entry) => entry.key === 'barbarian');

    expect(compendium.classes.map((entry) => entry.key).sort()).toEqual([...CHARACTER_CLASSES].sort());
    expect(barbarian).toMatchObject({
      id: '2014:barbar',
      hitDie: 12,
      primaryAbilities: ['strength'],
      savingThrows: ['strength', 'constitution'],
      skillChoice: {
        count: 2,
        options: ['animalHandling', 'athletics', 'intimidation', 'nature', 'perception', 'survival'],
      },
      armorTraining: 'Leichte und mittelschwere Rüstung, Schilde',
      toolProficiencies: null,
      spellcasting: null,
      subclassLevel: 3,
    });
    expect(barbarian?.table.rows[19]).toEqual(['+6', 'Meister der Wildnis', 'Unbegrenzt', '+4']);
  });

  it('kennt Zauberwirken, Unterklassen-Stufe und kuratierte Tabellenköpfe', () => {
    const entry = (key: string) => compendium.classes.find((candidate) => candidate.key === key);

    expect(entry('wizard')).toMatchObject({ spellcasting: { ability: 'intelligence', progression: 'full' } });
    expect(entry('wizard')?.subclassLevel).toBe(2);
    expect(entry('cleric')?.subclassLevel).toBe(1);
    expect(entry('paladin')?.spellcasting).toEqual({ ability: 'charisma', progression: 'half' });
    expect(entry('warlock')?.spellcasting).toEqual({ ability: 'charisma', progression: 'pact' });
    expect(entry('monk')?.table.columns).toEqual([
      'Übungsbonus',
      'Kampfkünste',
      'Ki-Punkte',
      'Ungerüstete Bewegung',
      'Merkmale',
    ]);
  });

  it('kuratiert Ressourcen nur auf vorhandene Spalten und leitet die Zaubervorbereitung aus der Tabelle ab', () => {
    const entry = (key: string) => compendium.classes.find((candidate) => candidate.key === key);
    const columnsUsed = compendium.classes.flatMap((characterClass) =>
      characterClass.resources.flatMap((resource) =>
        resource.uses.kind === 'column' ? [characterClass.table.columns.includes(resource.uses.column)] : [],
      ),
    );

    expect(columnsUsed.every(Boolean)).toBe(true);
    expect(entry('bard')?.spellPreparation?.mode).toBe('known');
    expect(entry('cleric')?.spellPreparation).toEqual({
      mode: 'prepared',
      spells: { kind: 'levelPlusModifier', divisor: 1 },
      cantripsColumn: 'Bekannte Zaubertricks',
    });
    expect(entry('wizard')?.spellPreparation?.mode).toBe('spellbook');
    expect(entry('fighter')?.spellPreparation).toBeNull();
  });

  it('liest Völker mit Unterarten, Größe, Bewegungsrate und Attributswerterhöhung', () => {
    const entry = (name: string) => compendium.species.find((candidate) => candidate.name === name);

    expect(compendium.species).toHaveLength(13);
    expect(entry('Zwerg')).toMatchObject({
      sizes: ['medium'],
      speed: 7.5,
      abilityScoreIncrease: { fixed: { constitution: 2 } },
    });
    expect(entry('Hügelzwerg')).toMatchObject({ parent: 'Zwerg', sizes: [], speed: null });
    expect(entry('Halbelf')?.abilityScoreIncrease).toEqual({ fixed: { charisma: 2 }, choice: { count: 2, amount: 1 } });
    expect(entry('Tiefling')?.sizes).toEqual(['medium']);
    expect(entry('Elf')?.description).toContain('**Sprachen:** Du kannst sowohl Elfisch');
  });

  it('liest den Hintergrund mit Übungen und getrennten Tabellen der empfohlenen Merkmale', () => {
    const [acolyte] = compendium.backgrounds;

    expect(compendium.backgrounds).toHaveLength(1);
    expect(acolyte).toMatchObject({
      name: 'Tempeldiener',
      skillProficiencies: ['insight', 'religion'],
      languages: 'Zwei deiner Wahl',
    });
    expect(acolyte?.description).toContain('| W6 | Makel |\n| --- | --- |\n| 1 | Ich urteile streng');
  });

  describe('Gegenstände', () => {
    const item = (name: string) => compendium.items.find((candidate) => candidate.name === name);

    it('kennt jeden kuratierten Gegenstand, jeden Zauber, den er wirkt, und jedes Wesen, das er ruft', () => {
      const slugs = new Set(compendium.items.map(({ slug }) => slug));
      // Wie in den erzeugten Datenmodulen: Umlaute zusammengesetzt
      const spells = new Set(compendium.spells.map(({ name }) => name.normalize('NFC')));
      const monsters = new Set(compendium.monsters.map(({ name }) => name));

      expect([
        Object.keys(SRD51_ITEM_MECHANICS).filter((slug) => !slugs.has(slug)),
        itemSpellNames(SRD51_ITEM_MECHANICS).filter((name) => !spells.has(name)),
        itemCreatureNames(SRD51_ITEM_MECHANICS).filter((name) => !monsters.has(name)),
      ]).toEqual([[], [], []]);
    });

    it('enthält Ausrüstung und magische Gegenstände mit eindeutigen Kennungen', () => {
      expect(compendium.items).toHaveLength(438);
      expect(new Set(compendium.items.map((candidate) => candidate.id)).size).toBe(438);
    });

    it('liest das Langschwert aus der Waffentabelle', () => {
      expect(item('Langschwert')).toMatchObject({
        category: 'weapon',
        cost: { amount: 15, coin: 'gp' },
        weight: 1.5,
        weapon: { category: 'martial', damage: { dice: '1W8', type: 'slashing' }, versatileDice: '1W10' },
      });
    });

    it('liest den Kettenpanzer mit Stärke und Nachteil beim Schleichen', () => {
      expect(item('Kettenpanzer')?.armor).toEqual({
        type: 'heavy',
        armorClass: 16,
        strength: 13,
        stealthDisadvantage: true,
      });
    });

    it('macht aus „Rüstung, +1, +2 oder +3“ drei Gegenstände mit eigener Seltenheit', () => {
      const variants = ['Rüstung, +1', 'Rüstung, +2', 'Rüstung, +3'].map((name) => [
        item(name)?.bonus,
        item(name)?.rarity,
      ]);

      expect(variants).toEqual([
        [1, 'rare'],
        [2, 'veryRare'],
        [3, 'legendary'],
      ]);
    });

    it('kennt Einstimmung, Ladungen und Wirkung magischer Gegenstände', () => {
      expect(item('Ring des Schutzes')).toMatchObject({ rarity: 'rare', attunement: true });
      expect(item('Ring des Schutzes')?.mechanics.passive).toHaveLength(2);
      expect(item('Zauberstab der magischen Geschosse')?.charges?.maximum).toBe(7);
      expect(item('Nimmervoller Beutel')?.container).toEqual({ capacity: 250, weightless: true });
    });

    it('übernimmt die Werte der genannten Grundrüstung', () => {
      expect(item('Drachenschuppenpanzer')?.armor?.armorClass).toBe(14);
      expect(item('Verzaubertes beschlagenes Leder')?.armor).toMatchObject({ type: 'light', armorClass: 12 });
    });

    it('liest Ladungen als Zahlwort, als Würfel und mit Aufladen im Morgengrauen', () => {
      const charges = (name: string) => item(name)?.charges;
      const named = ['Hammer des Blitzschlags', 'Stab der Bezauberung', 'Glocke des Öffnens', 'Dieb der neun Leben'];

      expect(named.map(charges)).toMatchObject([
        { maximum: 5 },
        { maximum: 10 },
        { maximum: 10 },
        { maximum: 9, recharge: null, start: { dice: '1W8+1' } },
      ]);
      expect(['Stab der Heilung', 'Würfel der Kraft'].map((name) => charges(name)?.recharge)).toEqual([
        { on: 'dawn', amount: { dice: '1W6+4' } },
        { on: 'dawn', amount: { dice: '1W20' } },
      ]);
    });

    it('nimmt die Kuration vor den Text: Die 24 Ladungen der Figur gehören nur der Ziege', () => {
      expect([item('Figur der wundersamen Kraft')?.charges, item('Hammer des Blitzschlags')?.attunement]).toEqual([
        null,
        true,
      ]);
    });

    it('führt Stäbe, die als Kampfstab taugen, mit dessen Werten und ihrem Bonus', () => {
      expect(item('Stab der Macht')).toMatchObject({ bonus: 2, weapon: { damage: { dice: '1W6' } } });
    });

    it('löst jeden Paketinhalt zu einem Gegenstand auf', () => {
      const slugs = new Set(compendium.items.map((candidate) => candidate.slug));
      const missing = compendium.items.flatMap((pack) => pack.contents.filter((content) => !slugs.has(content.slug)));

      expect(missing).toEqual([]);
      expect(item('Entdeckerausrüstung')?.weight).toBe(29.5);
    });
  });

  describe('Monster', () => {
    const monster = (name: string) => compendium.monsters.find((candidate) => candidate.name === name);

    it('enthält Monster, sonstige Kreaturen und NSCs mit eindeutigen Kennungen', () => {
      expect(compendium.monsters).toHaveLength(317);
      expect(new Set(compendium.monsters.map((candidate) => candidate.id)).size).toBe(317);
    });

    it('liest den Wertekasten des Wolfs', () => {
      expect(monster('Wolf')).toMatchObject({
        id: '2014:wolf',
        edition: '2014',
        sizes: ['medium'],
        type: 'beast',
        alignment: 'gesinnungslos',
        armorClass: 13,
        armorClassNote: '(natürliche Rüstung)',
        hitPoints: 11,
        hitDice: '2W8+2',
        speeds: { walk: 12 },
        abilities: { strength: 12, dexterity: 15, constitution: 12, intelligence: 3, wisdom: 12, charisma: 6 },
        skills: [
          { skill: 'stealth', bonus: 4 },
          { skill: 'perception', bonus: 3 },
        ],
        initiative: 2,
        passivePerception: 13,
        languages: null,
        challengeRating: 0.25,
        experience: 50,
        proficiencyBonus: 2,
      });
      expect(monster('Wolf')?.actions).toEqual([
        {
          name: 'Biss',
          description:
            'Nahkampfwaffenangriff: +4 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 7 (2W4+2) Stichschaden. Wenn das Ziel eine Kreatur ist, muss es einen SG-11-Stärkerettungswurf bestehen, oder es wird umgestoßen.',
          attack: {
            kind: 'melee',
            attackBonus: 4,
            reach: '1,5 m',
            damage: [{ average: 7, dice: '2W4+2', type: 'piercing' }],
          },
        },
      ]);
    });

    it('ergänzt die Rettungswürfe ohne Übung um den Attributsmodifikator', () => {
      expect(monster('Aboleth')?.savingThrows).toEqual({
        strength: 5,
        dexterity: -1,
        constitution: 6,
        intelligence: 8,
        wisdom: 6,
        charisma: 4,
      });
    });

    it('trennt den Hintergrund vom Wertekasten', () => {
      expect(monster('Blutfalke')?.actions.map((action) => action.name)).toEqual(['Schnabel']);
      expect(monster('Blutfalke')?.description).toMatch(/^Der Blutfalke wurde nach seinem tiefroten Gefieder/);
    });

    it('setzt Zauberlisten als Aufzählung ins Zauberwirken', () => {
      expect(monster('Lich')?.traits.find((trait) => trait.name === 'Zauberwirken')?.description).toContain(
        '- **1. Grad (4 Plätze):** Donnerwoge, Magie entdecken, Magisches Geschoss, Schild',
      );
    });

    it('liest legendäre Aktionen mit ihrer Einleitung', () => {
      expect(monster('Lich')?.legendaryActionsIntro).toMatch(/^Der Lich kann drei legendäre Aktionen/);
      expect(monster('Lich')?.legendaryActions.map((action) => action.name)).toContain('Zaubertrick');
    });
  });
});
