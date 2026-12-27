import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { readContentPacks, replacementProblems } from './loadContentPacks';

const roots: string[] = [];

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

/** Legt Dateien in einem frischen Ordner an: { 'pfad/datei.md': 'Inhalt' } */
async function aFolder(files: Readonly<Record<string, string>>): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), 'inhaltspakete-'));
  roots.push(root);
  for (const [path, text] of Object.entries(files)) {
    await mkdir(join(root, path, '..'), { recursive: true });
    await writeFile(join(root, path), text);
  }
  return root;
}

const feat = (name: string) => `---\ntype: feat\nname: ${name}\ncategory: general\n---\nText.\n`;

describe('readContentPacks', () => {
  it('liest jeden Unterordner mit paket.yaml als Paket, alphabetisch', async () => {
    const root = await aFolder({
      'xanathar/paket.yaml': 'name: Xanathar\nedition: 2014',
      'xanathar/talente/a.md': feat('Bärenstark'),
      'phb/paket.yaml': 'name: PHB\nedition: 2024',
      'phb/talente/b.md': feat('Zäh'),
      'notizen/idee.md': feat('Kein Paket'),
    });

    const { loaded } = await readContentPacks(root);

    expect([loaded.packs.map((pack) => pack.name), loaded.features.entries.map((feature) => feature.name)]).toEqual([
      ['PHB', 'Xanathar'],
      ['Zäh', 'Bärenstark'],
    ]);
  });

  it('liest einen Ordner mit paket.yaml selbst als Paket und überspringt versteckte Ordner', async () => {
    const root = await aFolder({
      'paket.yaml': 'name: Einzeln\nedition: 2024',
      'talente/a.md': feat('Zäh'),
      '.obsidian/vorlage.md': feat('Vorlage'),
    });

    const { loaded } = await readContentPacks(root);

    expect(loaded.features.entries.map((feature) => feature.name)).toEqual(['Zäh']);
  });

  it('meldet eine Kennung, die es in derselben Regelversion schon gibt, und behält die erste', async () => {
    const root = await aFolder({
      'a/paket.yaml': 'name: A\nedition: 2024',
      'a/zaeh.md': feat('Zäh'),
      'b/paket.yaml': 'name: B\nedition: 2024',
      'b/zaeh.md': feat('Zäh'),
    });

    const { loaded } = await readContentPacks(root);

    expect([
      loaded.features.entries.map((feature) => feature.source),
      loaded.problems.map((problem) => problem.file),
    ]).toEqual([['pack:a'], ['b/zaeh.md']]);
  });

  it('meldet einen fehlenden Paketordner, statt abzustürzen', async () => {
    const { loaded } = await readContentPacks('/gibt/es/nicht');

    expect([loaded.packs, loaded.problems[0]?.message]).toEqual([[], expect.stringContaining('nicht lesbar')]);
  });
});

describe('replacementProblems', () => {
  it('meldet replaces, deren Ziel es in der Regelversion des Pakets nicht gibt', async () => {
    const root = await aFolder({
      'alt/paket.yaml': 'name: Alt\nedition: 2014',
      'alt/flink.md': '---\ntype: feat\nname: Flink\nreplaces: Leichtfüßig\n---\nText.\n',
      'alt/zaeh.md': '---\ntype: feat\nname: Zäh\nreplaces: Robust\n---\nText.\n',
    });
    const { loaded } = await readContentPacks(root);

    const problems = replacementProblems(loaded, {
      spells: [],
      features: [{ slug: 'robust', edition: '2014' }],
      species: [],
      backgrounds: [],
      items: [],
      monsters: [],
    });

    expect(problems).toEqual([
      { file: 'alt/flink.md', message: 'replaces: „leichtfuessig“ gibt es nach den Regeln von 2014 nicht' },
    ]);
  });
});
