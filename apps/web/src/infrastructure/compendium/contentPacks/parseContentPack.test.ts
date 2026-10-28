import { describe, expect, it } from 'vitest';
import { type PackFile, parseContentPack } from './parseContentPack';

const MANIFEST_2024 = 'name: Unser Buch\nedition: 2024\n';

function aPack(files: readonly PackFile[], manifest = MANIFEST_2024) {
  return parseContentPack({ name: 'Unser Buch', manifest, files });
}

const file = (path: string, ...lines: string[]): PackFile => ({ path, text: lines.join('\n') });

const SPELL = file(
  'zauber/funkenregen.md',
  '---',
  'type: spell',
  'name: Funkenregen',
  'level: 2',
  'school: evocation',
  'classes: [sorcerer, wizard]',
  'castingTime: Aktion',
  'range: 18 Meter',
  'components: V, G, M (ein Feuerstein)',
  'duration: Konzentration, bis zu 1 Minute',
  '---',
  'Funken regnen herab.',
);

describe('parseContentPack', () => {
  it('beschreibt das Paket mit Kennung aus dem Ordnernamen', () => {
    expect(aPack([]).pack).toEqual({
      id: 'unser-buch',
      source: 'pack:unser-buch',
      name: 'Unser Buch',
      edition: '2024',
    });
  });

  it('liest einen Zauber und leitet die Konzentration aus der Wirkungsdauer ab', () => {
    expect(aPack([SPELL]).spells[0]?.entry).toMatchObject({
      id: 'pack:unser-buch:funkenregen',
      slug: 'funkenregen',
      source: 'pack:unser-buch',
      edition: '2024',
      concentration: true,
      ritual: false,
      components: { verbal: true, somatic: true, material: 'ein Feuerstein' },
      classes: ['sorcerer', 'wizard'],
      description: 'Funken regnen herab.',
      higherLevels: null,
    });
  });

  it('liest ein Unterklassenmerkmal mit Klasse und Gruppe', () => {
    const pack = aPack([
      file(
        'unterklassen/sturm.md',
        '---',
        'type: subclassFeature',
        'name: Sturmzorn',
        'origin: Domäne des Sturms',
        'class: cleric',
        'level: 1',
        '---',
        'Blitz und Donner.',
      ),
    ]);

    expect(pack.features[0]?.entry).toMatchObject({
      slug: 'domaene-des-sturms-sturmzorn',
      kind: 'subclassFeature',
      origin: 'Domäne des Sturms',
      characterClass: 'cleric',
      level: 1,
    });
  });

  it('ordnet ein Volksmerkmal seinem Volk zu, wenn keines angegeben ist', () => {
    const pack = aPack([
      file('spezies/fee.md', '---', 'type: speciesTrait', 'name: Feenflug', 'origin: Fee', '---', 'Du fliegst.'),
    ]);

    expect(pack.features[0]?.entry).toMatchObject({ origin: 'Fee', species: 'Fee' });
  });

  it('gibt Talenten nach den Regeln von 2014 die Kategorie „allgemein“', () => {
    const pack = aPack(
      [file('talente/zaeh.md', '---', 'type: feat', 'name: Zäh', '---', 'Mehr TP.')],
      'name: Alt\nedition: 2014',
    );

    expect(pack.features[0]?.entry).toMatchObject({ slug: 'zaeh', featCategory: 'general', edition: '2014' });
  });

  it('liest die Kennung des Eintrags, an dessen Stelle er tritt – auch als Name geschrieben', () => {
    const feat = file(
      'talente/flink.md',
      '---',
      'type: feat',
      'name: Flink',
      'replaces: Leichtfüßig',
      '---',
      'Schnell.',
    );

    expect(aPack([feat]).features[0]?.replaces).toBe('leichtfuessig');
  });

  it('meldet ungültige Felder mit Pfad und überspringt den Eintrag', () => {
    const broken = file('zauber/kaputt.md', '---', 'type: spell', 'name: Kaputt', 'level: 12', '---', 'Text.');

    const pack = aPack([broken, SPELL]);

    expect([pack.spells.length, pack.problems[0]?.file, pack.problems[0]?.message]).toEqual([
      1,
      'Unser Buch/zauber/kaputt.md',
      expect.stringContaining('level: Zu groß'),
    ]);
  });

  it('meldet Tippfehler in Feldnamen', () => {
    const typo = file('talente/x.md', '---', 'type: feat', 'name: X', 'prerequisit: Stufe 4', '---', 'Text.');

    expect(aPack([typo]).problems[0]?.message).toContain('prerequisit');
  });

  it('meldet einen Eintrag ohne Beschreibung', () => {
    const empty = file('talente/leer.md', '---', 'type: feat', 'name: Leer', '---', '');

    expect(aPack([empty]).problems).toEqual([
      { file: 'Unser Buch/talente/leer.md', message: 'Beschreibung fehlt (Text unter dem Kopf)' },
    ]);
  });

  it('überspringt Markdown ohne Kopf, etwa eine README', () => {
    const pack = aPack([file('README.md', '# Unser Buch', '', 'Hinweise.')]);

    expect([pack.spells, pack.features, pack.problems]).toEqual([[], [], []]);
  });

  it('überspringt das ganze Paket, wenn paket.yaml fehlerhaft ist', () => {
    const pack = aPack([SPELL], 'name: Ohne Regelversion\n');

    expect([pack.pack, pack.spells.length, pack.problems[0]?.file]).toEqual([null, 0, 'Unser Buch/paket.yaml']);
  });
});
