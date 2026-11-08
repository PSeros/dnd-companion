import { describe, expect, it } from 'vitest';
import type { Monster } from '../compendium/monster';
import { asCampaignId, asCharacterId, asEncounterId } from '../shared/ids';
import {
  addFoes,
  addHero,
  damageFoes,
  type Encounter,
  EncounterError,
  heroCombatant,
  newEncounter,
  setInitiative,
} from './encounter';
import {
  advanceTurn,
  canRequestInitiative,
  removeCombatants,
  requestInitiative,
  revertTurn,
  startEncounter,
  turnBoundaries,
  turnQueue,
  withoutMissingHeroes,
} from './encounterTurns';

const GOBLIN = { name: 'Goblin', hitPoints: 7, abilities: { dexterity: 14 } } as unknown as Monster;

const EMPTY = { ...newEncounter({ id: asEncounterId('e'), campaignId: asCampaignId('c'), name: 'Hinterhalt' }) };
const asked = (encounter: Encounter): Encounter => ({ ...encounter, status: 'initiative' });

/** Lyra 19, Goblin 1 und 2 je 11, Marik 8 */
function aPreparedFight(): Encounter {
  const withHeroes = addHero(
    addHero(EMPTY, heroCombatant({ id: 'lyra', characterId: asCharacterId('lyra'), dexterity: 16 })),
    heroCombatant({ id: 'marik', characterId: asCharacterId('marik'), dexterity: 12 }),
  );
  const withFoes = addFoes(withHeroes, {
    ids: ['g1', 'g2'],
    groupId: 'goblins',
    monster: GOBLIN,
    initiative: 11,
    hidden: false,
  });
  return asked(setInitiative(setInitiative(withFoes, ['lyra'], 19), ['marik'], 8));
}

const aRunningFight = () => startEncounter(aPreparedFight());
const renamedHero = (encounter: Encounter): Encounter['combatants'] =>
  encounter.combatants.map((combatant) =>
    combatant.id === 'lyra' && combatant.kind === 'hero'
      ? { ...combatant, characterId: asCharacterId('lyra-charakter') }
      : combatant,
  );
const after = (encounter: Encounter, turns: number): Encounter =>
  Array.from({ length: turns }).reduce<Encounter>((current) => advanceTurn(current), encounter);

describe('turnBoundaries', () => {
  it('Given ein Held ist dran, When ein Gegner folgt, Then endet der Zug über die Charakter-ID', () => {
    const fight = { ...aRunningFight(), combatants: renamedHero(aRunningFight()) };

    const result = turnBoundaries(fight, advanceTurn(fight));

    expect(result).toEqual([
      { anchorId: 'lyra-charakter', boundary: 'endOfTurn' },
      { anchorId: 'g1', boundary: 'startOfTurn' },
    ]);
  });

  it('Given niemand kann handeln, When der Zug nicht wechselt, Then gibt es keine Zuggrenze', () => {
    const fight = aRunningFight();

    expect(turnBoundaries(fight, fight)).toEqual([]);
  });
});

describe('startEncounter', () => {
  it('beginnt mit der höchsten Initiative in Runde 1', () => {
    const encounter = aRunningFight();

    expect([encounter.status, encounter.round, encounter.turnId]).toEqual(['running', 1, 'lyra']);
  });

  it('wartet, bis alle eine Initiative haben', () => {
    const encounter = asked(
      addHero(EMPTY, heroCombatant({ id: 'lyra', characterId: asCharacterId('lyra'), dexterity: 16 })),
    );

    expect(() => startEncounter(encounter)).toThrow(EncounterError);
  });

  it('lehnt einen Kampf ohne Teilnehmer ab', () => {
    expect(() => startEncounter(asked(EMPTY))).toThrow(EncounterError);
  });

  it('startet auch ohne Abfrage, wenn die Spielleitung alles selbst eingetragen hat', () => {
    expect(startEncounter({ ...aPreparedFight(), status: 'ready' }).status).toBe('running');
  });

  it('startet keinen gespeicherten Kampf, der nicht abgerufen wurde', () => {
    expect(() => startEncounter({ ...aPreparedFight(), status: 'preparing' })).toThrow(EncounterError);
  });
});

describe('requestInitiative', () => {
  it('fragt einen abgerufenen Kampf ab', () => {
    expect(requestInitiative({ ...EMPTY, status: 'ready' }).status).toBe('initiative');
  });

  it('fragt keinen gespeicherten Kampf ab', () => {
    expect(() => requestInitiative(EMPTY)).toThrow(EncounterError);
  });

  it('fragt einen laufenden Kampf nicht noch einmal ab', () => {
    expect(() => requestInitiative(aRunningFight())).toThrow(EncounterError);
  });

  it('merkt sich beim Abruf alle Helden als gefragt', () => {
    const encounter = requestInitiative({ ...aPreparedFight(), status: 'ready' });

    expect(encounter.combatants.filter((c) => c.kind === 'hero' && c.initiativeRequested)).toHaveLength(2);
  });

  describe('ein Held kommt mitten im Kampf dazu', () => {
    const joined = () =>
      addHero(aRunningFight(), heroCombatant({ id: 'neu', characterId: asCharacterId('neu'), dexterity: 10 }));
    const newHero = (encounter: Encounter) => encounter.combatants.find((combatant) => combatant.id === 'neu');

    it('wird nicht von selbst gefragt', () => {
      expect(newHero(joined())).toMatchObject({ initiativeRequested: false });
    });

    it('lässt sich danach fragen', () => {
      expect(canRequestInitiative(joined())).toBe(true);
    });

    it('wird auf Knopfdruck gefragt, und der Kampf läuft weiter', () => {
      const encounter = requestInitiative(joined());

      expect([encounter.status, newHero(encounter)]).toMatchObject(['running', { initiativeRequested: true }]);
    });

    it('wird nicht zweimal gefragt', () => {
      expect(canRequestInitiative(requestInitiative(joined()))).toBe(false);
    });

    it('braucht keine Frage, wenn die Spielleitung selbst einträgt', () => {
      expect(canRequestInitiative(setInitiative(joined(), ['neu'], 9))).toBe(false);
    });
  });
});

describe('advanceTurn', () => {
  it('geht in der Reihenfolge weiter', () => {
    expect(advanceTurn(aRunningFight()).turnId).toBe('g1');
  });

  it('beginnt nach dem Letzten die nächste Runde', () => {
    const encounter = after(aRunningFight(), 4);

    expect([encounter.round, encounter.turnId]).toEqual([2, 'lyra']);
  });

  it('überspringt besiegte Gegner', () => {
    const encounter = advanceTurn(damageFoes(aRunningFight(), ['g1'], 7));

    expect(encounter.turnId).toBe('g2');
  });

  it('geht erst nach dem Start', () => {
    expect(() => advanceTurn(aPreparedFight())).toThrow(EncounterError);
  });
});

describe('revertTurn', () => {
  it('geht einen Zug zurück', () => {
    expect(revertTurn(advanceTurn(aRunningFight())).turnId).toBe('lyra');
  });

  it('geht über den Rundenanfang zurück in die vorige Runde', () => {
    const encounter = revertTurn(after(aRunningFight(), 4));

    expect([encounter.round, encounter.turnId]).toEqual([1, 'marik']);
  });

  it('bleibt in Runde 1, auch ganz vorne', () => {
    expect(revertTurn(aRunningFight()).round).toBe(1);
  });
});

describe('removeCombatants', () => {
  it('nimmt Teilnehmer heraus', () => {
    const encounter = removeCombatants(aRunningFight(), ['g2']);

    expect(encounter.combatants.map((combatant) => combatant.id)).toEqual(['lyra', 'marik', 'g1']);
  });

  it('gibt den Zug weiter, wenn der Aktive geht', () => {
    expect(removeCombatants(aRunningFight(), ['lyra']).turnId).toBe('g1');
  });

  it('lässt den Zug, wenn jemand anderes geht', () => {
    expect(removeCombatants(aRunningFight(), ['g1']).turnId).toBe('lyra');
  });
});

describe('withoutMissingHeroes', () => {
  it('entfernt Helden, die nicht mehr im Abenteuer spielen', () => {
    const encounter = withoutMissingHeroes(aRunningFight(), ['lyra']);

    expect(encounter.combatants.map((combatant) => combatant.id)).toEqual(['lyra', 'g1', 'g2']);
  });
});

describe('turnQueue', () => {
  const ids = (encounter: Encounter, visible: (id: string) => boolean = () => true) =>
    turnQueue(encounter, (combatant) => visible(combatant.id)).map(({ combatant }) => combatant.id);

  it('steht zu Rundenbeginn in der Initiative-Reihenfolge', () => {
    expect(ids(aRunningFight())).toEqual(['lyra', 'g1', 'g2', 'marik']);
  });

  it('reiht den, der dran war, hinten wieder ein', () => {
    expect(ids(advanceTurn(aRunningFight()))).toEqual(['g1', 'g2', 'marik', 'lyra']);
  });

  it('markiert, wo die nächste Runde beginnt', () => {
    const queue = turnQueue(after(aRunningFight(), 2), () => true);

    expect(queue.map((entry) => entry.startsNextRound)).toEqual([false, false, true, false]);
  });

  it('setzt zu Rundenbeginn keine Marke', () => {
    const queue = turnQueue(aRunningFight(), () => true);

    expect(queue.some((entry) => entry.startsNextRound)).toBe(false);
  });

  it('lässt besiegte Gegner weg', () => {
    expect(ids(damageFoes(aRunningFight(), ['g1'], 7))).toEqual(['lyra', 'g2', 'marik']);
  });

  it('versetzt die Rundenmarke, wenn der Erste der Runde verborgen ist', () => {
    const queue = turnQueue(after(aRunningFight(), 2), (combatant) => combatant.id !== 'lyra');

    expect(queue.map(({ combatant, startsNextRound }) => [combatant.id, startsNextRound])).toEqual([
      ['g2', false],
      ['marik', false],
      ['g1', true],
    ]);
  });

  it('blendet aus, was der Betrachter nicht sehen darf', () => {
    expect(ids(aRunningFight(), (id) => id !== 'g2')).toEqual(['lyra', 'g1', 'marik']);
  });
});
