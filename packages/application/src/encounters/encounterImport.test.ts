import { CampaignPermissionError, type MonsterData } from '@dnd/domain';
import { aMonster, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { EncounterImportError } from '../errors';
import type { EncounterChange } from './encounterChange';
import type { ImportedFoe } from './encounterImport';

const goblin = aMonster({ name: 'Goblin', hitPoints: 7, edition: '2014' });
const owlbear = aMonster({ name: 'Eulenbär', slug: 'eulenbaer', hitPoints: 59, edition: '2014' });
const modernGoblin = aMonster({ name: 'Goblin-Krieger', hitPoints: 10, edition: '2024' });

/** Ein Wertekasten taugt auch als MonsterData; Kennung, Quelle und Regelversion vergibt der Import neu. */
const EVIL_CLERIC: MonsterData = aMonster({ name: 'Evil Cleric', hitPoints: 18, edition: '2024', source: 'srd521' });

const GOBLINS: ImportedFoe = {
  source: { kind: 'bestiary', name: 'goblin' },
  count: 4,
  hidden: false,
  individualInitiative: false,
};
const CLERICS: ImportedFoe = {
  source: { kind: 'custom', monster: EVIL_CLERIC },
  count: 2,
  hidden: true,
  individualInitiative: true,
};

/** Mira leitet ein Abenteuer nach den Regeln von 2014, Lyra spielt mit. */
async function aTable() {
  const bed = new CharacterTestbed({ ...CHARACTER_CATALOG, monsters: [goblin, owlbear, modernGoblin] });
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  const preview = (foes: readonly ImportedFoe[]) =>
    bed.previewEncounterImport.execute({ actorId: mira, campaignId, foes });
  const importFoes = (foes: readonly ImportedFoe[]) =>
    bed.importEncounter.execute({ actorId: mira, campaignId, name: 'Überfall', foes });
  const exported = (encounterId: Awaited<ReturnType<typeof importFoes>>) =>
    bed.exportEncounter.execute({ actorId: mira, campaignId, encounterId });
  return { bed, mira, lyra, campaignId, preview, importFoes, exported };
}

describe('PreviewEncounterImport', () => {
  it('Given einen Namen in anderer Schreibweise, When die Vorschau entsteht, Then findet sie das Bestiarium', async () => {
    const table = await aTable();

    const [resolved] = await table.preview([GOBLINS]);

    expect(resolved?.monster?.id).toBe('2014:goblin');
  });

  it('Given einen Namen mit Umlaut, When die Vorschau entsteht, Then findet sie ihn über die Kennung', async () => {
    const table = await aTable();

    const [resolved] = await table.preview([{ ...GOBLINS, source: { kind: 'bestiary', name: 'eulenbaer' } }]);

    expect(resolved?.monster?.name).toBe('Eulenbär');
  });

  it('Given einen Gegner aus der anderen Regelversion, When die Vorschau entsteht, Then fehlt er', async () => {
    const table = await aTable();

    const [resolved] = await table.preview([{ ...GOBLINS, source: { kind: 'bestiary', name: 'Goblin-Krieger' } }]);

    expect(resolved?.monster).toBeNull();
  });

  it('Given einen eigenen Wertekasten, When die Vorschau entsteht, Then bekommt er die Regelversion des Abenteuers', async () => {
    const table = await aTable();

    const [resolved] = await table.preview([CLERICS]);

    expect([resolved?.monster?.name, resolved?.monster?.edition, resolved?.monster?.source]).toEqual([
      'Evil Cleric',
      '2014',
      'homebrew',
    ]);
  });

  it('Given einen Mitspieler, When er eine Vorschau will, Then darf er nicht', async () => {
    const table = await aTable();

    const attempt = table.bed.previewEncounterImport.execute({
      actorId: table.lyra,
      campaignId: table.campaignId,
      foes: [GOBLINS],
    });

    await expect(attempt).rejects.toThrow(CampaignPermissionError);
  });
});

describe('ImportEncounter', () => {
  it('Given Bestiarium und eigene Wesen, When importiert, Then ist ein gespeicherter Kampf mit beiden Gruppen da', async () => {
    const table = await aTable();
    await table.importFoes([GOBLINS, CLERICS]);

    const saved = await table.bed.listSavedEncounters.execute({ actorId: table.mira, campaignId: table.campaignId });

    expect(saved.encounters.map(({ name, foes }) => ({ name, foes }))).toEqual([
      {
        name: 'Überfall',
        foes: [
          { name: 'Goblin', count: 4 },
          { name: 'Evil Cleric', count: 2 },
        ],
      },
    ]);
  });

  it('Given verborgene eigene Wesen, When importiert, Then bleiben sie für Mitspieler verborgen', async () => {
    const table = await aTable();
    const encounterId = await table.importFoes([CLERICS]);

    const view = await table.bed.getSavedEncounter.execute({
      actorId: table.mira,
      campaignId: table.campaignId,
      encounterId,
    });

    expect(view.rows.map((row) => (row.kind === 'foe' ? row.hidden : null))).toEqual([true, true]);
  });

  it('Given eigene Wesen, die einzeln würfeln, When importiert, Then würfelt jedes für sich', async () => {
    const table = await aTable();
    const encounterId = await table.importFoes([GOBLINS, CLERICS]);

    const view = await table.bed.getSavedEncounter.execute({
      actorId: table.mira,
      campaignId: table.campaignId,
      encounterId,
    });

    expect(view.rows.map((row) => (row.kind === 'foe' ? [row.monster.name, row.individualInitiative] : null))).toEqual([
      ['Goblin', false],
      ['Goblin', false],
      ['Goblin', false],
      ['Goblin', false],
      ['Evil Cleric', true],
      ['Evil Cleric', true],
    ]);
  });

  it('Given einen unbekannten Namen, When importiert, Then entsteht kein Kampf', async () => {
    const table = await aTable();

    const attempt = table.importFoes([GOBLINS, { ...GOBLINS, source: { kind: 'bestiary', name: 'Owlbear' } }]);

    await expect(attempt).rejects.toThrow(EncounterImportError);
  });
});

describe('Gegner in den laufenden Kampf importieren', () => {
  /** Ein Goblin mit Initiative 10 kämpft schon. */
  async function aRunningFight() {
    const table = await aTable();
    const { bed, mira, campaignId } = table;
    const savedId = await table.importFoes([{ ...GOBLINS, count: 1 }]);
    await bed.recallEncounter.execute({ actorId: mira, campaignId, encounterId: savedId });
    const view = async () => {
      const encounter = await bed.getEncounter.execute({ actorId: mira, campaignId });
      if (encounter === null) {
        throw new Error('Kein laufender Kampf');
      }
      return encounter;
    };
    const { id: encounterId, rows } = await view();
    const change = (input: EncounterChange) =>
      bed.changeEncounter.execute({ actorId: mira, campaignId, encounterId, change: input });
    await change({ kind: 'initiative', ids: rows.map((row) => row.id), value: 10 });
    await change({ kind: 'start' });
    return { change, view };
  }

  it('Given einen laufenden Kampf, When eigene Wesen dazukommen, Then stehen sie verborgen und ohne Initiative darin', async () => {
    const fight = await aRunningFight();

    await fight.change({ kind: 'importFoes', foes: [CLERICS] });

    const foes = (await fight.view()).rows.flatMap((row) => (row.kind === 'foe' ? [row] : []));
    expect(foes.map(({ name, initiative, hidden }) => [name, initiative, hidden])).toEqual([
      ['Goblin', 10, false],
      ['Evil Cleric 1', null, true],
      ['Evil Cleric 2', null, true],
    ]);
  });

  it('Given einen laufenden Kampf, When ein eigenes Wesen dazukommt, Then steht es im Verlauf', async () => {
    const fight = await aRunningFight();

    await fight.change({ kind: 'importFoes', foes: [{ ...CLERICS, count: 1 }] });

    expect((await fight.view()).log[0]).toEqual({ kind: 'joined', round: 1, name: 'Evil Cleric' });
  });

  it('Given einen unbekannten Namen, When importiert, Then scheitert der Import', async () => {
    const fight = await aRunningFight();

    const attempt = fight.change({
      kind: 'importFoes',
      foes: [CLERICS, { ...GOBLINS, source: { kind: 'bestiary', name: 'Owlbear' } }],
    });

    await expect(attempt).rejects.toThrow(EncounterImportError);
  });
});

describe('ExportEncounter', () => {
  it('Given einen importierten Kampf, When exportiert, Then Bestiarium als Name und eigene Wesen als Wertekasten', async () => {
    const table = await aTable();
    const encounterId = await table.importFoes([GOBLINS, CLERICS]);

    const exported = await table.exported(encounterId);

    expect(
      exported.groups.map(({ foe, count, hidden, individualInitiative }) => ({
        foe: foe.kind === 'bestiary' ? foe.name : foe.monster.name,
        kind: foe.kind,
        count,
        hidden,
        individualInitiative,
      })),
    ).toEqual([
      { foe: 'Goblin', kind: 'bestiary', count: 4, hidden: false, individualInitiative: false },
      { foe: 'Evil Cleric', kind: 'custom', count: 2, hidden: true, individualInitiative: true },
    ]);
  });

  it('Given einen angepassten Goblin, When exportiert, Then wird er ein eigener Eintrag mit Wertekasten', async () => {
    const table = await aTable();
    const encounterId = await table.importFoes([GOBLINS]);
    const view = await table.bed.getSavedEncounter.execute({
      actorId: table.mira,
      campaignId: table.campaignId,
      encounterId,
    });
    const [first] = view.rows;
    await table.bed.changeEncounter.execute({
      actorId: table.mira,
      campaignId: table.campaignId,
      encounterId,
      change: {
        kind: 'adjust',
        ids: [first?.id ?? ''],
        adjustment: {
          name: 'Goblin-Boss',
          armorClass: 17,
          hitPoints: 21,
          initiative: 2,
          walkSpeed: 9,
          abilities: goblin.abilities,
          traits: [],
          actions: [],
        },
      },
    });

    const exported = await table.exported(encounterId);

    expect(exported.groups.map(({ foe, count }) => [foe.kind, count])).toEqual([
      ['custom', 1],
      ['bestiary', 3],
    ]);
  });
});
