import { CampaignPermissionError, type Effect, EncounterError } from '@dnd/domain';
import { aCondition, aMonster, CHARACTER_CATALOG, CharacterTestbed, InMemoryCompendiumCatalog } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { ConcurrentModificationError, EncounterNotFoundError } from '../errors';
import type { EventFeed } from '../ports/eventFeed';
import { retryOnConflict } from './encounterAccess';
import type { EncounterChange } from './encounterChange';
import type { CompanionChange } from '../characters/companionChange';
import type { StateChange } from '../characters/stateChange';
import { GetBattleBar } from './getBattleBar';
import type { EncounterFoeRow, EncounterHeroRow } from './getEncounter';

const goblin = aMonster({ name: 'Goblin', hitPoints: 7, edition: '2014' });
const ogre = aMonster({ name: 'Oger', hitPoints: 59, edition: '2014' });
const modernOgre = aMonster({ name: 'Oger 2024', hitPoints: 68, edition: '2024' });
const CONDITIONS = [
  aCondition({ name: 'Erschöpfung', key: 'exhaustion' }),
  aCondition({ name: 'Vergiftet', key: 'poisoned' }),
];

/** Mira leitet, Lyra spielt Elaria, Morn hat keinen Charakter im Abenteuer. „Hinterhalt“ ist gespeichert. */
async function aTable() {
  const bed = new CharacterTestbed({
    ...CHARACTER_CATALOG,
    monsters: [goblin, ogre, modernOgre],
    conditions: CONDITIONS,
  });
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const characterId = await bed.characterOf(lyra, 'Elaria');
  await bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId });
  const encounterId = await bed.createEncounter.execute({ actorId: mira, campaignId, name: 'Hinterhalt' });
  const edit = (encounterChange: EncounterChange) =>
    bed.changeEncounter.execute({ actorId: mira, campaignId, encounterId, change: encounterChange });
  const saved = () => bed.getSavedEncounter.execute({ actorId: mira, campaignId, encounterId });
  const recall = () => bed.recallEncounter.execute({ actorId: mira, campaignId, encounterId });
  const view = async () => {
    const encounter = await bed.getEncounter.execute({ actorId: mira, campaignId });
    if (encounter === null) {
      throw new Error('Kein Kampf');
    }
    return encounter;
  };
  const change = async (encounterChange: EncounterChange) =>
    bed.changeEncounter.execute({
      actorId: mira,
      campaignId,
      encounterId: (await view()).id,
      change: encounterChange,
    });
  const foes = async () => (await view()).rows.filter((row): row is EncounterFoeRow => row.kind === 'foe');
  const foeIds = async () => (await foes()).map((foe) => foe.id);
  return {
    bed,
    mira,
    lyra,
    morn,
    campaignId,
    characterId,
    encounterId,
    edit,
    saved,
    recall,
    change,
    view,
    foes,
    foeIds,
  };
}

type Table = Awaited<ReturnType<typeof aTable>>;

/** Zwei Goblins mit Initiative 11, Elaria 15: Sie beginnt. */
async function aRunningFight(table: Table): Promise<void> {
  await table.edit({ kind: 'addFoes', monsterId: goblin.id, count: 2, initiative: 11 });
  await table.recall();
  await table.change({ kind: 'requestInitiative' });
  await table.bed.enterInitiative.execute({
    actorId: table.lyra,
    characterId: table.characterId,
    initiative: 15,
  });
  await table.change({ kind: 'start' });
}

describe('Initiative der Gegner würfeln', () => {
  it('Given Goblins und ein Oger ohne Initiative, When die SL würfelt, Then würfelt jede Gruppe einmal mit Bonus', async () => {
    const table = await aTable();
    await table.edit({ kind: 'addFoes', monsterId: goblin.id, count: 2, initiative: null });
    await table.edit({ kind: 'addFoes', monsterId: ogre.id, count: 1, initiative: null });
    await table.recall();
    table.bed.dice.enqueue([14, 3]);

    await table.change({ kind: 'rollFoeInitiative' });

    expect((await table.foes()).map((foe) => [foe.name, foe.initiative])).toEqual([
      ['Goblin 1', 16],
      ['Goblin 2', 16],
      ['Oger', 5],
    ]);
  });

  it('Given Goblins, die einzeln würfeln, When die SL würfelt, Then hat jeder Goblin seinen eigenen Wurf', async () => {
    const table = await aTable();
    await table.edit({ kind: 'addFoes', monsterId: goblin.id, count: 2, initiative: null });
    const [groupId = ''] = (await table.saved()).rows.flatMap((row) => (row.kind === 'foe' ? [row.groupId] : []));
    await table.edit({ kind: 'splitInitiative', groupId });
    await table.recall();
    table.bed.dice.enqueue([14, 3]);

    await table.change({ kind: 'rollFoeInitiative' });

    expect((await table.foes()).map((foe) => [foe.name, foe.initiative, foe.individualInitiative])).toEqual([
      ['Goblin 1', 16, true],
      ['Goblin 2', 5, true],
    ]);
  });

  it('Given eine Gruppe mit Initiative, When die SL einen einzeln würfelnden Goblin neu würfelt, Then nur ihn', async () => {
    const table = await aTable();
    await table.edit({ kind: 'addFoes', monsterId: goblin.id, count: 2, initiative: 10 });
    const ids = (await table.saved()).rows.flatMap((row) => (row.kind === 'foe' ? [row] : []));
    await table.edit({ kind: 'splitInitiative', groupId: ids[0]?.groupId ?? '' });
    table.bed.dice.enqueue([19]);

    await table.edit({ kind: 'rollInitiative', ids: [ids[1]?.id ?? ''] });

    expect((await table.saved()).rows.map((row) => row.initiative)).toEqual([21, 10]);
  });
});

describe('Kampfleiste bei der TP-Stufe „nichts“', () => {
  async function aFallenElaria() {
    const table = await aTable();
    await aRunningFight(table);
    const { bed, mira, lyra, campaignId, characterId } = table;
    await bed.changeState.execute({ actorId: lyra, characterId, change: { kind: 'damage', amount: 7 } });
    await bed.updateCampaignRules.execute({
      actorId: mira,
      campaignId,
      rules: { encumbrance: 'standard', wildShapeCreatures: 'beasts', hitPointVisibility: 'none' },
    });
    const heroDown = async (actorId: typeof lyra) =>
      (await bed.getBattleBar.execute({ actorId })).bar?.tokens.find(({ kind }) => kind === 'hero')?.down;
    return { ...table, heroDown };
  }

  it('Given Elaria auf 0 TP, When ein Mitspieler die Leiste sieht, Then verrät sie nichts', async () => {
    const { morn, heroDown } = await aFallenElaria();

    expect(await heroDown(morn)).toBe(false);
  });

  it('Given Elaria auf 0 TP, When Lyra die Leiste sieht, Then ist ihr Held am Boden', async () => {
    const { lyra, heroDown } = await aFallenElaria();

    expect(await heroDown(lyra)).toBe(true);
  });

  it('Given Elaria auf 0 TP, When die SL die Leiste sieht, Then ist der Held am Boden', async () => {
    const { mira, heroDown } = await aFallenElaria();

    expect(await heroDown(mira)).toBe(true);
  });
});

describe('Wirkungen im Kampf', () => {
  const blessing = (anchorId: string, remaining: number): Omit<Effect, 'id'> => ({
    name: 'Segnen',
    source: 'spell',
    changes: [],
    duration: { kind: 'rounds', remaining, total: 10, tickOn: 'startOfTurn', anchorId },
  });

  async function aBlessedFight(remaining: number) {
    const table = await aTable();
    await aRunningFight(table);
    await table.bed.changeState.execute({
      actorId: table.lyra,
      characterId: table.characterId,
      change: { kind: 'applyEffect', effect: blessing(table.characterId, remaining) },
    });
    const effects = async () =>
      (await table.bed.getCharacter.execute({ actorId: table.lyra, characterId: table.characterId })).character.state
        .effects;
    return { ...table, effects };
  }

  it('Given eine Wirkung auf Elaria, When die SL den Kampf sieht, Then steht sie in Elarias Zeile', async () => {
    const { view } = await aBlessedFight(8);

    const row = (await view()).rows.find((entry): entry is EncounterHeroRow => entry.kind === 'hero');

    expect(row?.effects.map(({ name }) => name)).toEqual(['Segnen']);
  });

  it('Given ein Zustand auf Elaria, When die SL den Kampf sieht, Then steht er getrennt von den Wirkungen', async () => {
    const { bed, lyra, characterId, view } = await aBlessedFight(8);
    const poisoned: Omit<Effect, 'id'> = {
      name: 'poisoned',
      source: 'condition',
      condition: 'poisoned',
      changes: [],
      duration: { kind: 'untilRemoved' },
    };
    await bed.changeState.execute({ actorId: lyra, characterId, change: { kind: 'applyEffect', effect: poisoned } });

    const row = (await view()).rows.find((entry): entry is EncounterHeroRow => entry.kind === 'hero');

    expect([row?.conditions, row?.effects.map(({ name }) => name)]).toEqual([
      [{ name: 'Vergiftet', key: 'poisoned' }],
      ['Segnen'],
    ]);
  });

  it('Given ein Goblin mit Zustand, When die SL den Kampf sieht, Then kennt die Zeile die Art des Zustands', async () => {
    const { change, foes, foeIds } = await aBlessedFight(8);
    await change({ kind: 'addCondition', ids: (await foeIds()).slice(0, 1), condition: 'Vergiftet' });

    const [goblinRow] = await foes();

    expect(goblinRow?.conditions).toEqual([{ name: 'Vergiftet', key: 'poisoned' }]);
  });

  it('Given ein Zustand ohne Regeltext, When die SL den Kampf sieht, Then steht nur sein Name da', async () => {
    const { change, foes, foeIds } = await aBlessedFight(8);
    await change({ kind: 'addCondition', ids: (await foeIds()).slice(0, 1), condition: 'Verflucht' });

    const [goblinRow] = await foes();

    expect(goblinRow?.conditions).toEqual([{ name: 'Verflucht', key: null }]);
  });

  it('Given eine Wirkung von Elaria, When ein Gegner dran ist, Then läuft sie noch nicht herunter', async () => {
    const { change, effects } = await aBlessedFight(2);

    await change({ kind: 'next' });

    expect((await effects()).map(({ duration }) => duration)).toMatchObject([{ remaining: 2 }]);
  });

  it('Given eine Wirkung von Elaria, When ihr Zug wieder beginnt, Then ist sie eine Runde kürzer', async () => {
    const { change, effects } = await aBlessedFight(2);
    await change({ kind: 'next' });
    await change({ kind: 'next' });

    await change({ kind: 'next' });

    expect((await effects()).map(({ duration }) => duration)).toMatchObject([{ remaining: 1, total: 10 }]);
  });

  it('Given die letzte Runde, When Elarias Zug wieder beginnt, Then endet die Wirkung', async () => {
    const { change, effects } = await aBlessedFight(1);
    await change({ kind: 'next' });
    await change({ kind: 'next' });

    await change({ kind: 'next' });

    expect(await effects()).toEqual([]);
  });
});

describe('Gespeicherte Kämpfe', () => {
  it('Given zwei gespeicherte Kämpfe, When die SL die Liste öffnet, Then stehen beide mit Gegnern darin', async () => {
    const { bed, mira, campaignId, edit } = await aTable();
    await bed.createEncounter.execute({ actorId: mira, campaignId, name: 'Brücke' });
    await edit({ kind: 'addFoes', monsterId: goblin.id, count: 2, initiative: null });

    const { encounters } = await bed.listSavedEncounters.execute({ actorId: mira, campaignId });

    expect(encounters.map(({ name, foes }) => [name, foes])).toEqual([
      ['Brücke', []],
      ['Hinterhalt', [{ name: 'Goblin', count: 2 }]],
    ]);
  });

  it('Given ein Mitspieler, When er einen Kampf anlegen will, Then wird das abgelehnt', async () => {
    const { bed, lyra, campaignId } = await aTable();

    await expect(bed.createEncounter.execute({ actorId: lyra, campaignId, name: 'X' })).rejects.toThrow(
      CampaignPermissionError,
    );
  });

  it('Given ein Mitspieler, When er die Liste öffnen will, Then wird das abgelehnt', async () => {
    const { bed, lyra, campaignId } = await aTable();

    await expect(bed.listSavedEncounters.execute({ actorId: lyra, campaignId })).rejects.toThrow(
      CampaignPermissionError,
    );
  });

  it('Given ein gespeicherter Kampf, When die SL ihn umbenennt, Then trägt er den neuen Namen', async () => {
    const { edit, saved } = await aTable();

    await edit({ kind: 'rename', name: 'Brücke' });

    expect((await saved()).name).toBe('Brücke');
  });

  it('Given ein gespeicherter Kampf, When die SL ihn löscht, Then ist er weg', async () => {
    const { bed, mira, campaignId, encounterId } = await aTable();

    await bed.deleteEncounter.execute({ actorId: mira, campaignId, encounterId });

    const { encounters } = await bed.listSavedEncounters.execute({ actorId: mira, campaignId });
    expect(encounters).toEqual([]);
  });

  it('Given ein Kampf eines anderen Abenteuers, When die SL ihn öffnet, Then gibt es ihn nicht', async () => {
    const { bed, mira, encounterId } = await aTable();
    const other = await bed.campaignLedBy(mira, 'Anderes');

    await expect(bed.getSavedEncounter.execute({ actorId: mira, campaignId: other, encounterId })).rejects.toThrow(
      EncounterNotFoundError,
    );
  });

  it('Given ein Goblin im Kampf, When die SL noch einen Goblin wählt, Then wächst die Gruppe', async () => {
    const { edit, saved } = await aTable();
    await edit({ kind: 'addFoes', monsterId: goblin.id, count: 1, initiative: 9 });

    await edit({ kind: 'addFoes', monsterId: goblin.id, count: 1, initiative: null });

    expect((await saved()).rows.map((row) => [row.name, row.initiative])).toEqual([
      ['Goblin 1', 9],
      ['Goblin 2', 9],
    ]);
  });

  it('Given ein Oger der anderen Regelversion, When die SL ihn wählt, Then kommt er nicht dazu', async () => {
    const { edit, saved } = await aTable();

    await edit({ kind: 'addFoes', monsterId: modernOgre.id, count: 1, initiative: null });

    expect((await saved()).rows).toEqual([]);
  });

  it('Given die Gegnersuche, When die SL sucht, Then findet sie nur ihre Regelversion', async () => {
    const { bed, mira, campaignId } = await aTable();

    const found = await bed.searchFoes.execute({ actorId: mira, campaignId, query: 'Oger' });

    expect(found.map((option) => option.name)).toEqual(['Oger']);
  });
});

describe('Abrufen', () => {
  it('Given ein gespeicherter Kampf, When Lyra die Leiste lädt, Then sieht sie nichts', async () => {
    const { bed, lyra } = await aTable();

    const { bar } = await bed.getBattleBar.execute({ actorId: lyra });

    expect(bar).toBeNull();
  });

  it('Given ein gespeicherter Kampf, When die SL ihn abruft, Then ist Elaria dabei und die Fassung bleibt', async () => {
    const { bed, mira, campaignId, recall, view } = await aTable();

    await recall();

    const { encounters } = await bed.listSavedEncounters.execute({ actorId: mira, campaignId });
    expect([(await view()).rows.map((row) => row.name), encounters.map(({ name }) => name)]).toEqual([
      ['Elaria'],
      ['Hinterhalt'],
    ]);
  });

  it('Given ein laufender Kampf, When die SL einen zweiten abruft, Then wird das abgelehnt', async () => {
    const { recall } = await aTable();
    await recall();

    await expect(recall()).rejects.toThrow(EncounterError);
  });

  it('Given ein abgerufener Kampf, When die SL Werte ändert und beendet, Then bleibt die Fassung unverändert', async () => {
    const table = await aTable();
    await aRunningFight(table);
    await table.change({ kind: 'remove', ids: await table.foeIds() });

    await table.bed.endEncounter.execute({ actorId: table.mira, campaignId: table.campaignId });

    expect((await table.saved()).rows).toHaveLength(2);
  });

  it('Given ein beendeter Kampf, When die SL ihn erneut abruft, Then beginnt er mit vollen TP', async () => {
    const table = await aTable();
    await aRunningFight(table);
    await table.change({ kind: 'damage', ids: await table.foeIds(), amount: 3 });
    await table.bed.endEncounter.execute({ actorId: table.mira, campaignId: table.campaignId });

    await table.recall();

    expect((await table.foes()).map((foe) => foe.hitPoints.current)).toEqual([7, 7]);
  });

  it('Given ein gespeicherter Kampf, When die SL Verlauf und Kämpfe lädt, Then läuft keiner', async () => {
    const { bed, mira, campaignId } = await aTable();

    expect(await bed.getEncounter.execute({ actorId: mira, campaignId })).toBeNull();
  });
});

describe('Initiative und Start', () => {
  it('Given eine fehlende Initiative, When die SL startet, Then geht es noch nicht los', async () => {
    const { recall, change } = await aTable();
    await recall();

    await expect(change({ kind: 'start' })).rejects.toThrow(EncounterError);
  });

  it('Given ein gespeicherter Kampf, When jemand ihn direkt startet, Then wird das abgelehnt', async () => {
    const { edit } = await aTable();

    await expect(edit({ kind: 'start' })).rejects.toThrow(EncounterError);
  });

  it('Given der Kampf ist abgerufen, When Lyra die Leiste lädt, Then sieht sie noch nichts', async () => {
    const { bed, lyra, recall } = await aTable();

    await recall();

    const { bar } = await bed.getBattleBar.execute({ actorId: lyra });
    expect(bar).toBeNull();
  });

  it('Given der Kampf ist abgerufen, When die SL alles selbst einträgt und startet, Then läuft er ohne Abfrage', async () => {
    const { bed, lyra, recall, change, view } = await aTable();
    await recall();
    await change({ kind: 'initiative', ids: [(await view()).rows[0]?.id ?? ''], value: 12 });

    await change({ kind: 'start' });

    const { bar } = await bed.getBattleBar.execute({ actorId: lyra });
    expect([bar?.status, bar?.prompts]).toEqual(['running', []]);
  });

  it('Given die SL fragt ab, When Lyra die Leiste lädt, Then soll sie eintragen', async () => {
    const { bed, lyra, recall, change } = await aTable();
    await recall();

    await change({ kind: 'requestInitiative' });

    const { bar } = await bed.getBattleBar.execute({ actorId: lyra });
    expect(bar?.prompts.map((prompt) => [prompt.name, prompt.initiative])).toEqual([['Elaria', null]]);
  });

  it('Given die SL fragt ab, When Lyra die Leiste lädt, Then steht ihr Initiativebonus dabei', async () => {
    const { bed, lyra, recall, change } = await aTable();
    await recall();

    await change({ kind: 'requestInitiative' });

    const { bar } = await bed.getBattleBar.execute({ actorId: lyra });
    expect(bar?.prompts.map((prompt) => prompt.modifier)).toEqual([3]);
  });

  it('Given die SL fragt ab, When Morn ohne Helden die Leiste lädt, Then soll er nichts eintragen', async () => {
    const { bed, morn, recall, change } = await aTable();
    await recall();

    await change({ kind: 'requestInitiative' });

    const { bar } = await bed.getBattleBar.execute({ actorId: morn });
    expect([bar?.status, bar?.prompts]).toEqual(['initiative', []]);
  });

  it('Given die SL fragt ab, When Lyra eine 15 einträgt, Then steht sie bei der SL', async () => {
    const { bed, lyra, characterId, recall, change, view } = await aTable();
    await recall();
    await change({ kind: 'requestInitiative' });

    await bed.enterInitiative.execute({ actorId: lyra, characterId, initiative: 15 });

    expect((await view()).rows[0]?.initiative).toBe(15);
  });

  it('Given ein fremder Charakter, When Morn dessen Initiative einträgt, Then wird das abgelehnt', async () => {
    const { bed, morn, characterId, recall, change } = await aTable();
    await recall();
    await change({ kind: 'requestInitiative' });

    await expect(bed.enterInitiative.execute({ actorId: morn, characterId, initiative: 15 })).rejects.toThrow();
  });

  it('Given die SL hat noch nicht gefragt, When Lyra schon einträgt, Then wird das abgelehnt', async () => {
    const { bed, lyra, characterId, recall } = await aTable();
    await recall();

    await expect(bed.enterInitiative.execute({ actorId: lyra, characterId, initiative: 15 })).rejects.toThrow(
      EncounterError,
    );
  });

  it('Given nur ein gespeicherter Kampf, When Lyra schon einträgt, Then wird das abgelehnt', async () => {
    const { bed, lyra, characterId } = await aTable();

    await expect(bed.enterInitiative.execute({ actorId: lyra, characterId, initiative: 15 })).rejects.toThrow(
      EncounterError,
    );
  });
});

describe('Der laufende Kampf', () => {
  it('Given alle Initiativen, When die SL startet, Then beginnt die höchste', async () => {
    const table = await aTable();

    await aRunningFight(table);

    const { status, round, turnId, rows } = await table.view();
    expect([status, round, turnId]).toEqual(['running', 1, rows[0]?.id]);
  });

  it('Given zwei Goblins, When Sammelschaden sie trifft, Then verlieren beide TP', async () => {
    const table = await aTable();
    await aRunningFight(table);

    await table.change({ kind: 'damage', ids: await table.foeIds(), amount: 3 });

    expect((await table.foes()).map((foe) => foe.hitPoints.current)).toEqual([4, 4]);
  });

  it('Given ein Goblin fällt, When der Verlauf gelesen wird, Then steht beides darin', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const [first] = await table.foeIds();

    await table.change({ kind: 'damage', ids: [first ?? ''], amount: 7 });

    expect((await table.view()).log.slice(0, 2)).toEqual([
      { kind: 'defeated', round: 1, name: 'Goblin 1' },
      { kind: 'damage', round: 1, name: 'Goblin 1', amount: 7 },
    ]);
  });

  it('Given Lyra trägt Schaden ein, When die SL den Kampf lädt, Then sieht sie TP und Verlauf', async () => {
    const table = await aTable();
    await aRunningFight(table);

    await table.bed.changeState.execute({
      actorId: table.lyra,
      characterId: table.characterId,
      change: { kind: 'damage', amount: 7 },
    });

    const { rows, log } = await table.view();
    expect([rows[0]?.kind === 'hero' && rows[0].stats.hitPoints, log.slice(0, 2).map((entry) => entry.kind)]).toEqual([
      0,
      ['dropped', 'damage'],
    ]);
  });

  it('Given nur ein gespeicherter Kampf, When Lyra Schaden einträgt, Then entsteht kein Ereignis', async () => {
    const { bed, lyra, characterId, campaignId } = await aTable();
    const before = await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] });

    await bed.changeState.execute({ actorId: lyra, characterId, change: { kind: 'damage', amount: 1 } });

    expect(await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] })).toBe(before);
  });

  it('Given ein laufender Kampf, When die SL weiterschaltet, Then gibt es ein neues Ereignis', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const before = await table.bed.latestCampaignEvent.execute({ campaignIds: [table.campaignId] });

    await table.change({ kind: 'next' });

    expect(await table.bed.latestCampaignEvent.execute({ campaignIds: [table.campaignId] })).toBeGreaterThan(before);
  });

  it('Given Elaria verlässt das Abenteuer, When die SL den Kampf lädt, Then fehlt sie', async () => {
    const table = await aTable();
    await aRunningFight(table);

    await table.bed.unassign.execute({ actorId: table.lyra, characterId: table.characterId });

    expect((await table.view()).rows.map((row) => row.name)).toEqual(['Goblin 1', 'Goblin 2']);
  });

  it('Given ein Mitspieler, When er den Kampf der SL laden will, Then wird das abgelehnt', async () => {
    const { bed, lyra, campaignId } = await aTable();

    await expect(bed.getEncounter.execute({ actorId: lyra, campaignId })).rejects.toThrow(CampaignPermissionError);
  });

  it('Given ein Mitspieler, When er weiterschalten will, Then wird das abgelehnt', async () => {
    const table = await aTable();
    await aRunningFight(table);

    await expect(
      table.bed.changeEncounter.execute({
        actorId: table.lyra,
        campaignId: table.campaignId,
        encounterId: (await table.view()).id,
        change: { kind: 'next' },
      }),
    ).rejects.toThrow(CampaignPermissionError);
  });
});

describe('Ein Held kommt mitten im Kampf dazu', () => {
  async function aFightElariaJoinsLate(table: Table) {
    await table.edit({ kind: 'addFoes', monsterId: goblin.id, count: 1, initiative: 11 });
    await table.recall();
    const elaria = (await table.view()).rows.find((row) => row.kind === 'hero')?.id ?? '';
    await table.change({ kind: 'remove', ids: [elaria] });
    await table.change({ kind: 'start' });
    await table.change({ kind: 'addHero', characterId: table.characterId, initiative: null });
  }

  it('Given Elaria kommt dazu, When Lyra die Leiste lädt, Then wird sie noch nicht gefragt', async () => {
    const table = await aTable();
    await aFightElariaJoinsLate(table);

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.lyra });

    expect(bar?.prompts).toEqual([]);
  });

  it('Given Elaria kommt dazu, When die SL den Kampf lädt, Then bekommt sie den Knopf', async () => {
    const table = await aTable();

    await aFightElariaJoinsLate(table);

    expect((await table.view()).canRequestInitiative).toBe(true);
  });

  it('Given die SL hat noch nicht gefragt, When Lyra einträgt, Then wird das abgelehnt', async () => {
    const table = await aTable();
    await aFightElariaJoinsLate(table);

    await expect(
      table.bed.enterInitiative.execute({ actorId: table.lyra, characterId: table.characterId, initiative: 15 }),
    ).rejects.toThrow(EncounterError);
  });

  it('Given die SL fragt, When Lyra die Leiste lädt, Then soll sie eintragen, und der Kampf läuft weiter', async () => {
    const table = await aTable();
    await aFightElariaJoinsLate(table);

    await table.change({ kind: 'requestInitiative' });

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.lyra });
    expect([bar?.status, bar?.prompts.map((prompt) => prompt.name)]).toEqual(['running', ['Elaria']]);
  });
});

describe('Die Leiste', () => {
  it('Given ein laufender Kampf, When Lyra die Leiste lädt, Then haben Gegner keine Namen', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.lyra });

    expect(bar?.tokens.map((token) => [token.kind, token.name, token.active, token.own])).toEqual([
      ['hero', 'Elaria', true, true],
      ['foe', null, false, false],
      ['foe', null, false, false],
    ]);
  });

  it('Given ein laufender Kampf, When die SL die Leiste lädt, Then sieht sie die Namen', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.mira });

    expect([bar?.gameMaster, bar?.tokens.map((token) => token.name)]).toEqual([
      true,
      ['Elaria', 'Goblin 1', 'Goblin 2'],
    ]);
  });

  it('Given ein verborgener Goblin, When Lyra die Leiste lädt, Then fehlt er in der Reihenfolge', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const [first] = await table.foeIds();

    await table.change({ kind: 'hidden', ids: [first ?? ''], hidden: true });

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.lyra });
    expect(bar?.tokens.filter((token) => token.kind === 'foe')).toHaveLength(1);
  });

  it('Given der Zug geht weiter, When Lyra die Leiste lädt, Then reiht sie sich hinten ein', async () => {
    const table = await aTable();
    await aRunningFight(table);

    await table.change({ kind: 'next' });

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.lyra });
    expect(bar?.tokens.map((token) => [token.kind, token.startsNextRound])).toEqual([
      ['foe', false],
      ['foe', false],
      ['hero', true],
    ]);
  });

  it('Given die SL beendet den Kampf, When Lyra die Leiste lädt, Then ist sie weg', async () => {
    const table = await aTable();
    await aRunningFight(table);

    await table.bed.endEncounter.execute({ actorId: table.mira, campaignId: table.campaignId });

    const { bar } = await table.bed.getBattleBar.execute({ actorId: table.lyra });
    expect(bar).toBeNull();
  });

  it('Given ein neues Ereignis, When Morn die Leiste lädt, Then nennt sie den Stand', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const { cursor } = await table.bed.getBattleBar.execute({ actorId: table.morn });

    expect(cursor).toBe(await table.bed.latestCampaignEvent.execute({ campaignIds: [table.campaignId] }));
  });

  it('Given der Kampf endet, während Morn lädt, When der Stand das Ende schon kennt, Then auch die Leiste', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const { bed, mira, morn, campaignId } = table;
    const eventFeed: EventFeed = {
      latestEventId: async (campaignIds) => {
        await bed.endEncounter.execute({ actorId: mira, campaignId });
        return bed.unitOfWork.latestEventId(campaignIds);
      },
      latestEventIdFor: (userId) => bed.unitOfWork.latestEventIdFor(userId),
      newsSince: (campaignIds, after) => bed.unitOfWork.newsSince(campaignIds, after),
    };
    const catalog = new InMemoryCompendiumCatalog(CHARACTER_CATALOG);
    const getBattleBar = new GetBattleBar({ catalog, unitOfWork: bed.unitOfWork, eventFeed });

    const { bar } = await getBattleBar.execute({ actorId: morn });

    expect(bar).toBeNull();
  });
});

/** Worüber die offenen Seiten Bescheid bekommen, wenn `act` läuft */
async function topicsOf(table: Table, act: () => Promise<unknown>) {
  const campaignIds = [table.campaignId];
  const after = await table.bed.latestCampaignEvent.execute({ campaignIds });
  await act();
  return (await table.bed.campaignNewsSince.execute({ campaignIds, after }))?.topics ?? null;
}

describe('Themen der Ereignisse', () => {
  it('Given ein laufender Kampf, When ein Gegner Schaden nimmt, Then betrifft es nur die Kampfseite der SL', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const [first = ''] = await table.foeIds();

    const topics = await topicsOf(table, () => table.change({ kind: 'damage', ids: [first], amount: 3 }));

    expect(topics).toEqual(['combat']);
  });

  it('Given ein laufender Kampf, When ein Gegner besiegt wird, Then betrifft es auch die Leiste', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const [first = ''] = await table.foeIds();

    const topics = await topicsOf(table, () => table.change({ kind: 'damage', ids: [first], amount: 7 }));

    expect(topics).toEqual(['combat', 'table']);
  });

  it('Given ein laufender Kampf, When die SL einen Gegner verbirgt, Then betrifft es auch die Leiste', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const [first = ''] = await table.foeIds();

    const topics = await topicsOf(table, () => table.change({ kind: 'hidden', ids: [first], hidden: true }));

    expect(topics).toEqual(['combat', 'table']);
  });

  it('Given keine Wirkungen, When die SL weiterschaltet, Then bleiben die Bögen unberührt', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const topics = await topicsOf(table, () => table.change({ kind: 'next' }));

    expect(topics).toEqual(['combat', 'table']);
  });

  it('Given Elaria im Kampf, When die SL sie vergiftet, Then betrifft es ihren Bogen', async () => {
    const table = await aTable();
    await aRunningFight(table);
    const ids = (await table.view()).rows.filter(({ kind }) => kind === 'hero').map(({ id }) => id);

    const topics = await topicsOf(table, () => table.change({ kind: 'addCondition', ids, condition: 'Vergiftet' }));

    expect(topics).toEqual(['combat', `hero:${table.characterId}`]);
  });

  it('Given Elaria mit 7 TP, When sie 1 Schaden nimmt, Then betrifft es nur ihren Bogen', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const topics = await topicsOf(table, () => elariaTakes(table, 1));

    expect(topics).toEqual([`hero:${table.characterId}`]);
  });

  it('Given Elaria mit 7 TP, When sie zu Boden geht, Then betrifft es auch die Leiste', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const topics = await topicsOf(table, () => elariaTakes(table, 7));

    expect(topics).toEqual([`hero:${table.characterId}`, 'table']);
  });

  it('Given die Initiative wird abgefragt, When sich Elarias Bogen ändert, Then lädt die Abfrage nach', async () => {
    const table = await aTable();
    await table.recall();
    await table.change({ kind: 'requestInitiative' });

    const topics = await topicsOf(table, () => elariaTakes(table, 1));

    expect(topics).toEqual([`hero:${table.characterId}`, 'table']);
  });

  it('Given ein abgerufener Kampf, When die SL die Initiative abfragt, Then laden alle Seiten neu', async () => {
    const table = await aTable();
    await table.recall();

    const topics = await topicsOf(table, () => table.change({ kind: 'requestInitiative' }));

    expect(topics).toBe('everything');
  });

  it('Given ein laufender Kampf, When die SL ihn beendet, Then laden alle Seiten neu', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const topics = await topicsOf(table, () =>
      table.bed.endEncounter.execute({ actorId: table.mira, campaignId: table.campaignId }),
    );

    expect(topics).toBe('everything');
  });
});

function elariaTakes(table: Table, amount: number): Promise<void> {
  const { bed, lyra, characterId } = table;
  return bed.changeState.execute({ actorId: lyra, characterId, change: { kind: 'damage', amount } });
}

describe('Navigation', () => {
  it('Given Lyras Charakter im Abenteuer, When die Navigation geladen wird, Then führt sie zu ihm', async () => {
    const { bed, lyra, campaignId, characterId } = await aTable();

    const { ownCharacterIds } = await bed.getCampaignNavigation.execute({ actorId: lyra, campaignId });

    expect(ownCharacterIds).toEqual([characterId]);
  });

  it('Given ein laufender Kampf, When die Navigation geladen wird, Then ist er live', async () => {
    const table = await aTable();
    await aRunningFight(table);

    const { combatLive } = await table.bed.getCampaignNavigation.execute({
      actorId: table.morn,
      campaignId: table.campaignId,
    });

    expect(combatLive).toBe(true);
  });

  it('Given die Live-Verbindung, When Morn sie öffnet, Then beobachtet sie sein Abenteuer', async () => {
    const { bed, morn, campaignId } = await aTable();

    expect(await bed.listLiveCampaigns.execute({ actorId: morn })).toEqual([campaignId]);
  });
});

describe('retryOnConflict', () => {
  it('versucht es nach einem Konflikt noch einmal', async () => {
    let calls = 0;

    const result = await retryOnConflict(async () => {
      calls += 1;
      if (calls === 1) {
        throw new ConcurrentModificationError('Encounter', 'e');
      }
      return 'ok';
    });

    expect(result).toBe('ok');
  });

  it('gibt nach drei Konflikten auf', async () => {
    await expect(
      retryOnConflict(() => Promise.reject(new ConcurrentModificationError('Encounter', 'e'))),
    ).rejects.toThrow(ConcurrentModificationError);
  });
});

describe('Zustände der Helden', () => {
  async function aFight() {
    const table = await aTable();
    await aRunningFight(table);
    const elaria = async () => (await table.view()).rows.find((row): row is EncounterHeroRow => row.kind === 'hero');
    const poison = async () =>
      table.change({ kind: 'addCondition', ids: [(await elaria())?.id ?? ''], condition: 'Vergiftet' });
    const cure = async () =>
      table.change({ kind: 'removeCondition', ids: [(await elaria())?.id ?? ''], condition: 'Vergiftet' });
    const changeOwn = (change: StateChange) =>
      table.bed.changeState.execute({ actorId: table.lyra, characterId: table.characterId, change });
    const effects = async () =>
      (await table.bed.getCharacter.execute({ actorId: table.lyra, characterId: table.characterId })).character.state
        .effects;
    return { ...table, elaria, poison, cure, changeOwn, effects };
  }

  it('Given ein laufender Kampf, When die SL Elaria vergiftet, Then trägt ihr Bogen den Zustand', async () => {
    const { poison, effects } = await aFight();

    await poison();

    expect((await effects()).map(({ condition }) => condition)).toEqual(['poisoned']);
  });

  it('Given Elaria ist vergiftet, When die SL den Zustand entfernt, Then ist er vom Bogen', async () => {
    const { poison, cure, effects } = await aFight();
    await poison();

    await cure();

    expect(await effects()).toEqual([]);
  });

  it('Given ein laufender Kampf, When die SL Elaria vergiftet, Then steht es im Verlauf', async () => {
    const { poison, view } = await aFight();

    await poison();

    expect((await view()).log[0]).toEqual({ kind: 'condition', round: 1, name: 'Elaria', condition: 'Vergiftet' });
  });

  it('Given ein laufender Kampf, When Lyra Elaria selbst vergiftet, Then sieht die SL es im Verlauf', async () => {
    const { changeOwn, view } = await aFight();

    await changeOwn({ kind: 'addCondition', condition: 'poisoned' });

    expect((await view()).log[0]).toEqual({ kind: 'condition', round: 1, name: 'Elaria', condition: 'Vergiftet' });
  });

  it('Given Lyra hat Elaria vergiftet, When sie den Zustand beendet, Then steht auch das im Verlauf', async () => {
    const { changeOwn, effects, view } = await aFight();
    await changeOwn({ kind: 'addCondition', condition: 'poisoned' });
    const [poisoned] = await effects();

    await changeOwn({ kind: 'endEffect', effectId: poisoned?.id ?? '' });

    expect((await view()).log[0]).toEqual({
      kind: 'conditionEnded',
      round: 1,
      name: 'Elaria',
      condition: 'Vergiftet',
    });
  });

  it('Given die Zustände der Regelversion, When die SL einen Helden wählt, Then fehlt Erschöpfung', async () => {
    const { view } = await aFight();

    expect((await view()).heroConditions).toEqual(['Vergiftet']);
  });
});

describe('Erschöpfung der Helden', () => {
  async function aFight() {
    const table = await aTable();
    await aRunningFight(table);
    const elaria = async () => (await table.view()).rows.find((row): row is EncounterHeroRow => row.kind === 'hero');
    const exhaust = async (delta: 1 | -1) =>
      table.change({ kind: 'exhaustion', ids: [(await elaria())?.id ?? ''], delta });
    const changeOwn = (change: StateChange) =>
      table.bed.changeState.execute({ actorId: table.lyra, characterId: table.characterId, change });
    const exhaustion = async () =>
      (await table.bed.getCharacter.execute({ actorId: table.lyra, characterId: table.characterId })).character.state
        .exhaustion;
    return { ...table, elaria, exhaust, changeOwn, exhaustion };
  }

  it('Given ein laufender Kampf, When die SL Elaria erschöpft, Then trägt ihr Bogen Stufe 1', async () => {
    const { exhaust, exhaustion } = await aFight();

    await exhaust(1);

    expect(await exhaustion()).toBe(1);
  });

  it('Given Elaria hat Stufe 2, When die SL eine Stufe nimmt, Then zeigt ihre Zeile Stufe 1', async () => {
    const { exhaust, elaria } = await aFight();
    await exhaust(1);
    await exhaust(1);

    await exhaust(-1);

    expect((await elaria())?.exhaustion).toBe(1);
  });

  it('Given ein laufender Kampf, When die SL Elaria erschöpft, Then steht die Stufe im Verlauf', async () => {
    const { exhaust, view } = await aFight();

    await exhaust(1);

    expect((await view()).log[0]).toEqual({ kind: 'condition', round: 1, name: 'Elaria', condition: 'Erschöpfung 1' });
  });

  it('Given keine Erschöpfung, When die SL eine Stufe nimmt, Then steht nichts im Verlauf', async () => {
    const { exhaust, view } = await aFight();

    await exhaust(-1);

    expect((await view()).log.map(({ kind }) => kind)).toEqual(['started']);
  });

  it('Given ein laufender Kampf, When Lyra zwei Stufen setzt, Then sieht die SL die Stufe im Verlauf', async () => {
    const { changeOwn, view } = await aFight();

    await changeOwn({ kind: 'exhaustion', delta: 2 });

    expect((await view()).log[0]).toEqual({ kind: 'condition', round: 1, name: 'Elaria', condition: 'Erschöpfung 2' });
  });

  it('Given Elaria hat Stufe 1, When Lyra sie auf 0 setzt, Then endet die Erschöpfung im Verlauf', async () => {
    const { changeOwn, view } = await aFight();
    await changeOwn({ kind: 'exhaustion', delta: 1 });

    await changeOwn({ kind: 'exhaustion', delta: -1 });

    expect((await view()).log[0]).toEqual({
      kind: 'conditionEnded',
      round: 1,
      name: 'Elaria',
      condition: 'Erschöpfung',
    });
  });
});

describe('Gefährten im Kampf', () => {
  /** Lyra hat im laufenden Kampf einen Goblin gerufen. */
  async function aFightWithCompanion() {
    const table = await aTable();
    await aRunningFight(table);
    const changeCompanions = (change: CompanionChange) =>
      table.bed.changeCompanions.execute({ actorId: table.lyra, characterId: table.characterId, change });
    await changeCompanions({ kind: 'call', creatureId: goblin.id, count: 1, bonded: false });
    const hero = async () => (await table.view()).rows.find((row): row is EncounterHeroRow => row.kind === 'hero');
    return { table, changeCompanions, hero };
  }

  it('Given ein laufender Kampf, When Lyra ein Wesen ruft, Then hängt es unter Elaria und steht im Verlauf', async () => {
    const { table, hero } = await aFightWithCompanion();

    const [companion] = (await hero())?.companions ?? [];

    expect([companion?.name, companion?.hitPoints.current, (await table.view()).log[0]]).toEqual([
      'Goblin',
      7,
      { kind: 'joined', round: 1, name: 'Goblin' },
    ]);
  });

  it('Given ein gerufenes Wesen, When es auf 0 TP fällt, Then sieht die SL Schaden und Sturz', async () => {
    const { table, changeCompanions, hero } = await aFightWithCompanion();
    const companionId = (await hero())?.companions[0]?.id ?? '';

    await changeCompanions({ kind: 'damage', companionId, amount: 7 });

    expect((await table.view()).log.slice(0, 2)).toEqual([
      { kind: 'dropped', round: 1, name: 'Goblin' },
      { kind: 'damage', round: 1, name: 'Goblin', amount: 7 },
    ]);
  });

  it('Given ein gerufenes Wesen, When es weggeschickt wird, Then ist es fort und steht im Verlauf', async () => {
    const { table, changeCompanions, hero } = await aFightWithCompanion();

    await changeCompanions({ kind: 'dismiss', creatureId: goblin.id });

    expect([(await hero())?.companions, (await table.view()).log[0]]).toEqual([
      [],
      { kind: 'left', round: 1, name: 'Goblin' },
    ]);
  });

  it('Given nur ein gespeicherter Kampf, When Lyra ein Wesen ruft, Then entsteht kein Ereignis', async () => {
    const { bed, lyra, characterId, campaignId } = await aTable();
    const before = await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] });

    await bed.changeCompanions.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'call', creatureId: goblin.id, count: 1, bonded: false },
    });

    expect(await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] })).toBe(before);
  });

  it('Given ein laufender Kampf, When Lyra nur einen Favoriten setzt, Then entsteht kein Ereignis', async () => {
    const { table, changeCompanions } = await aFightWithCompanion();
    const before = await table.bed.latestCampaignEvent.execute({ campaignIds: [table.campaignId] });

    await changeCompanions({ kind: 'favorite', creatureId: ogre.id });

    expect(await table.bed.latestCampaignEvent.execute({ campaignIds: [table.campaignId] })).toBe(before);
  });
});
