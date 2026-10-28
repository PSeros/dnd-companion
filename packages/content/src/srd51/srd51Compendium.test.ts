import { readFileSync } from 'node:fs';
import { CONDITION_KEYS, SPELLCASTING_CLASSES } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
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

  it('liest Feuerball wie im Regelwerk', () => {
    expect(spell('Feuerball')).toMatchObject({
      id: 'srd51:feuerball',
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
    expect(compendium.features.find((feature) => feature.id === 'srd51:barbar-kampfrausch')).toMatchObject({
      kind: 'classFeature',
      characterClass: 'barbarian',
      level: 1,
    });
    expect(compendium.features.find((feature) => feature.id === 'srd51:pfad-des-berserkers-raserei')?.level).toBe(3);
    expect(compendium.features.find((feature) => feature.id === 'srd51:zwerg-dunkelsicht')?.kind).toBe('speciesTrait');
    expect(compendium.features.find((feature) => feature.id === 'srd51:ringer')?.prerequisite).toBe(
      'Mindestens Stärke 13',
    );
  });

  it('ordnet Merkmale einer Unterart ihrem Volk zu und nennt Völker in der Einzahl', () => {
    const feature = (id: string) => compendium.features.find((candidate) => candidate.id === id);

    expect(feature('srd51:hochelf-zaubertrick')).toMatchObject({ origin: 'Hochelf', species: 'Elf' });
    expect(feature('srd51:drachenbluetiger-odemwaffe')?.species).toBe('Drachenblütiger');
  });

  it('führt Metamagie-Optionen und Paktgaben als eigene Fähigkeiten', () => {
    const feature = (id: string) => compendium.features.find((candidate) => candidate.id === id);

    expect(feature('srd51:metamagie-gespiegelter-zauber')).toMatchObject({
      origin: 'Metamagie',
      characterClass: 'sorcerer',
      level: 3,
    });
    expect(feature('srd51:zauberer-metamagie')?.description).toContain('- Gespiegelter Zauber');
    expect(feature('srd51:zauberer-metamagie')?.description).not.toContain('zweite Kreatur');
    expect(feature('srd51:segen-des-pakts-pakt-der-klinge')?.origin).toBe('Segen des Pakts');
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

  it('enthält alle 15 Zustände', () => {
    expect(compendium.conditions.map((condition) => condition.key).sort()).toEqual([...CONDITION_KEYS].sort());
  });
});
