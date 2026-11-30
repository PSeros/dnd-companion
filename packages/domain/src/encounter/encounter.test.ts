import { describe, expect, it } from 'vitest';
import { asCampaignId, asCharacterId, asEncounterId } from '../shared/ids';
import type { Monster } from '../compendium/monster';
import {
  addFoeCondition,
  addFoes,
  addHero,
  damageFoes,
  type Encounter,
  EncounterError,
  foeName,
  type FoeCombatant,
  grantFoesTemporaryHitPoints,
  healFoes,
  heroCombatant,
  InvalidFoeChangeError,
  newEncounter,
  recallEncounter,
  removeFoeCondition,
  renameEncounter,
  setHidden,
  setInitiative,
} from './encounter';
import { adjustFoes, adjustmentOf, type FoeAdjustment, isUnadjusted } from './foeAdjustment';
import { joinGroupInitiative, rerollInitiative, rollFoeInitiative, splitGroupInitiative } from './groupInitiative';

const OGRE = {
  name: 'Oger',
  hitPoints: 59,
  armorClass: 11,
  initiative: -1,
  speeds: { walk: 12 },
  abilities: { strength: 19, dexterity: 8, constitution: 16, intelligence: 5, wisdom: 7, charisma: 7 },
  traits: [],
  actions: [
    {
      name: 'Knüppel',
      description: 'Trifft.',
      attack: { kind: 'melee', attackBonus: 6, reach: '1,5 m', damage: [] },
    },
  ],
} as unknown as Monster;

function anEncounter(): Encounter {
  return addHero(
    newEncounter({ id: asEncounterId('e1'), campaignId: asCampaignId('c1'), name: 'Hinterhalt' }),
    heroCombatant({ id: 'h1', characterId: asCharacterId('marik'), dexterity: 12 }),
  );
}

function withOgres(count: number): Encounter {
  return addFoes(anEncounter(), {
    ids: Array.from({ length: count }, (_, index) => `f${index + 1}`),
    groupId: 'g1',
    monster: OGRE,
    initiative: null,
    hidden: false,
  });
}

function foe(encounter: Encounter, id: string): FoeCombatant {
  const found = encounter.combatants.find((combatant) => combatant.id === id);
  if (found?.kind !== 'foe') {
    throw new Error(`Kein Gegner ${id}`);
  }
  return found;
}

describe('newEncounter', () => {
  it('beginnt geheim in Vorbereitung und ohne Zug', () => {
    const encounter = anEncounter();

    expect([encounter.status, encounter.round, encounter.turnId]).toEqual(['preparing', 1, null]);
  });
});

describe('Name', () => {
  it('ist ohne Leerzeichen am Rand gespeichert', () => {
    expect(renameEncounter(anEncounter(), '  Brücke ').name).toBe('Brücke');
  });

  it('darf nicht leer sein', () => {
    expect(() => renameEncounter(anEncounter(), ' ')).toThrow(EncounterError);
  });
});

describe('recallEncounter', () => {
  const lyra = heroCombatant({ id: 'lyra', characterId: asCharacterId('lyra'), dexterity: 16 });
  const recall = (saved: Encounter) => {
    let next = 0;
    return recallEncounter(saved, {
      id: asEncounterId('live'),
      heroes: [lyra],
      nextId: () => {
        next += 1;
        return `neu${next}`;
      },
    });
  };

  it('fragt die Initiative noch nicht ab', () => {
    expect(recall(withOgres(1)).status).toBe('ready');
  });

  it('läuft als neue Kopie mit eigener Kennung', () => {
    const live = recall(withOgres(1));

    expect([live.id, live.version, live.name]).toEqual(['live', 0, 'Hinterhalt']);
  });

  it('nimmt die heutigen Helden statt der gespeicherten', () => {
    const live = recall(withOgres(1));

    expect(live.combatants.map((combatant) => combatant.id)).toEqual(['lyra', 'neu1']);
  });

  it('behält gespeicherte Anpassungen der Gegner', () => {
    const live = recall(setHidden(withOgres(1), ['f1'], true));

    expect(foe(live, 'neu1').hidden).toBe(true);
  });

  it('ruft nur Gespeichertes ab', () => {
    expect(() => recall(recall(withOgres(1)))).toThrow(EncounterError);
  });
});

describe('addFoes', () => {
  it('kopiert den Wertekasten und gibt jedem die vollen TP', () => {
    const encounter = withOgres(1);

    expect(foe(encounter, 'f1').hitPoints).toEqual({ current: 59, maximum: 59, temporary: 0 });
  });

  it('übernimmt die Geschicklichkeit des Wertekastens für den Gleichstand', () => {
    expect(foe(withOgres(1), 'f1').dexterity).toBe(8);
  });

  it('setzt die Nummern der Gruppe fort', () => {
    const encounter = addFoes(withOgres(2), {
      ids: ['f3'],
      groupId: 'g1',
      monster: OGRE,
      initiative: null,
      hidden: false,
    });

    expect(foe(encounter, 'f3').number).toBe(3);
  });
});

describe('foeName', () => {
  it('nummeriert mehrere gleiche Gegner', () => {
    const encounter = withOgres(2);

    expect(foeName(encounter, foe(encounter, 'f2'))).toBe('Oger 2');
  });

  it('lässt die Nummer bei einem einzelnen Gegner weg', () => {
    const encounter = withOgres(1);

    expect(foeName(encounter, foe(encounter, 'f1'))).toBe('Oger');
  });
});

describe('setInitiative', () => {
  it('gilt für alle genannten Teilnehmer, auch Helden', () => {
    const encounter = setInitiative(withOgres(1), ['h1', 'f1'], 14);

    expect(encounter.combatants.map((combatant) => combatant.initiative)).toEqual([14, 14]);
  });
});

describe('rollFoeInitiative', () => {
  const GOBLIN = { ...OGRE, name: 'Goblin', initiative: 2 } as Monster;

  function withOgresAndGoblin(): Encounter {
    return addFoes(withOgres(2), { ids: ['f3'], groupId: 'g2', monster: GOBLIN, initiative: null, hidden: false });
  }

  it('Given zwei Gruppen ohne Initiative, When gewürfelt wird, Then würfelt jede Gruppe einmal mit ihrem Bonus', () => {
    const rolls = [12, 5];

    const encounter = rollFoeInitiative(withOgresAndGoblin(), () => rolls.shift() ?? 0);

    expect(encounter.combatants.map((combatant) => combatant.initiative)).toEqual([null, 11, 11, 7]);
  });

  it('Given eingetragene Initiative, When gewürfelt wird, Then bleibt sie stehen', () => {
    const encounter = rollFoeInitiative(setInitiative(withOgresAndGoblin(), ['f1', 'f2'], 9), () => 5);

    expect(encounter.combatants.map((combatant) => combatant.initiative)).toEqual([null, 9, 9, 7]);
  });

  it('Given Oger, die einzeln würfeln, When gewürfelt wird, Then hat jeder seinen eigenen Wurf', () => {
    const rolls = [12, 5, 3];

    const encounter = rollFoeInitiative(splitGroupInitiative(withOgresAndGoblin(), 'g1'), () => rolls.shift() ?? 0);

    expect(encounter.combatants.map((combatant) => combatant.initiative)).toEqual([null, 11, 4, 5]);
  });
});

describe('rerollInitiative', () => {
  it('Given eine gemeinsame Gruppe mit Initiative, When neu gewürfelt wird, Then einmal für alle', () => {
    const rolls = [15, 2];

    const encounter = rerollInitiative(
      setInitiative(withOgres(2), ['f1', 'f2'], 9),
      ['f1', 'f2'],
      () => rolls.shift() ?? 0,
    );

    expect(encounter.combatants.map((combatant) => combatant.initiative)).toEqual([null, 14, 14]);
  });

  it('Given einzeln würfelnde Oger, When einer neu würfelt, Then ändert sich nur seiner', () => {
    const encounter = rerollInitiative(
      splitGroupInitiative(setInitiative(withOgres(2), ['f1', 'f2'], 9), 'g1'),
      ['f2'],
      () => 18,
    );

    expect(encounter.combatants.map((combatant) => combatant.initiative)).toEqual([null, 9, 17]);
  });
});

describe('Gruppen-Initiative', () => {
  it('Given eine einzeln würfelnde Gruppe, When ein Gegner dazukommt, Then würfelt er auch einzeln und beginnt ohne Wert', () => {
    const split = splitGroupInitiative(setInitiative(withOgres(2), ['f1', 'f2'], 9), 'g1');

    const encounter = addFoes(split, { ids: ['f3'], groupId: 'g1', monster: OGRE, initiative: 9, hidden: false });

    expect([foe(encounter, 'f3').individualInitiative, foe(encounter, 'f3').initiative]).toEqual([true, null]);
  });

  it('Given verschiedene Werte, When die Gruppe wieder gemeinsam würfelt, Then gilt der Wert des ersten Gegners', () => {
    const split = setInitiative(splitGroupInitiative(setInitiative(withOgres(2), ['f1'], 15), 'g1'), ['f2'], 4);

    const encounter = joinGroupInitiative(split, 'g1');

    expect(
      [foe(encounter, 'f1'), foe(encounter, 'f2')].map((ogre) => [ogre.initiative, ogre.individualInitiative]),
    ).toEqual([
      [15, false],
      [15, false],
    ]);
  });
});

describe('setHidden', () => {
  it('verbirgt nur Gegner', () => {
    const encounter = setHidden(withOgres(1), ['f1'], true);

    expect(foe(encounter, 'f1').hidden).toBe(true);
  });
});

describe('Schaden und Heilung an Gegnern', () => {
  it('trifft alle ausgewählten Gegner', () => {
    const encounter = damageFoes(withOgres(2), ['f1', 'f2'], 20);

    expect([foe(encounter, 'f1').hitPoints.current, foe(encounter, 'f2').hitPoints.current]).toEqual([39, 39]);
  });

  it('lässt Helden unberührt, die TP stehen auf ihrem Bogen', () => {
    const encounter = damageFoes(withOgres(1), ['h1'], 20);

    expect(encounter.combatants[0]).toEqual(withOgres(1).combatants[0]);
  });

  it('heilt höchstens bis zum Maximum', () => {
    const encounter = healFoes(damageFoes(withOgres(1), ['f1'], 5), ['f1'], 20);

    expect(foe(encounter, 'f1').hitPoints.current).toBe(59);
  });

  it('lässt temporäre TP zuerst den Schaden abfangen', () => {
    const encounter = damageFoes(grantFoesTemporaryHitPoints(withOgres(1), ['f1'], 5), ['f1'], 8);

    expect(foe(encounter, 'f1').hitPoints).toEqual({ current: 56, maximum: 59, temporary: 0 });
  });

  it.each([0, -3, 1.5])('lehnt den Betrag %d ab', (amount) => {
    expect(() => damageFoes(withOgres(1), ['f1'], amount)).toThrow(InvalidFoeChangeError);
  });
});

describe('Zustände', () => {
  it('trägt einen Zustand nur einmal ein', () => {
    const encounter = addFoeCondition(addFoeCondition(withOgres(1), ['f1'], 'Liegend'), ['f1'], 'Liegend');

    expect(foe(encounter, 'f1').conditions).toEqual(['Liegend']);
  });

  it('entfernt einen Zustand wieder', () => {
    const encounter = removeFoeCondition(addFoeCondition(withOgres(1), ['f1'], 'Liegend'), ['f1'], 'Liegend');

    expect(foe(encounter, 'f1').conditions).toEqual([]);
  });
});

describe('adjustFoes', () => {
  const adjustment: FoeAdjustment = {
    name: 'Oger-Häuptling',
    armorClass: 14,
    hitPoints: 80,
    initiative: 1,
    walkSpeed: 15,
    abilities: { strength: 20, dexterity: 12, constitution: 16, intelligence: 8, wisdom: 7, charisma: 9 },
    traits: [{ name: 'Brüllen', description: 'Laut.' }],
    actions: [{ name: 'Knüppel', description: 'Trifft hart.' }],
  };

  it('ändert die Werte nur für diesen Gegner', () => {
    const encounter = adjustFoes(withOgres(2), ['f1'], adjustment);

    expect([foe(encounter, 'f1').monster.name, foe(encounter, 'f2').monster.name]).toEqual(['Oger-Häuptling', 'Oger']);
  });

  it('behält die erlittenen Wunden, wenn sich das Maximum ändert', () => {
    const encounter = adjustFoes(damageFoes(withOgres(1), ['f1'], 9), ['f1'], adjustment);

    expect(foe(encounter, 'f1').hitPoints).toEqual({ current: 71, maximum: 80, temporary: 0 });
  });

  it('behält die Angriffswerte eines Merkmals mit gleichem Namen', () => {
    const encounter = adjustFoes(withOgres(1), ['f1'], adjustment);

    expect(foe(encounter, 'f1').monster.actions[0]?.attack?.attackBonus).toBe(6);
  });

  it('nutzt die neue Geschicklichkeit für den Gleichstand', () => {
    expect(foe(adjustFoes(withOgres(1), ['f1'], adjustment), 'f1').dexterity).toBe(12);
  });

  it('lehnt einen leeren Namen ab', () => {
    expect(() => adjustFoes(withOgres(1), ['f1'], { ...adjustment, name: ' ' })).toThrow(InvalidFoeChangeError);
  });
});

describe('adjustmentOf', () => {
  it('übernimmt die Werte des Wertekastens', () => {
    const adjustment = adjustmentOf(OGRE);

    expect([adjustment.name, adjustment.armorClass, adjustment.hitPoints, adjustment.walkSpeed]).toEqual([
      'Oger',
      11,
      59,
      12,
    ]);
  });
});

describe('isUnadjusted', () => {
  it('Given eine Kopie mit anders sortierten Attributen, When verglichen, Then unverändert', () => {
    const copy = {
      ...OGRE,
      abilities: { charisma: 7, wisdom: 7, intelligence: 5, constitution: 16, dexterity: 8, strength: 19 },
    };

    expect(isUnadjusted(copy, OGRE)).toBe(true);
  });

  it('Given eine Kopie mit geändertem Aktionstext, When verglichen, Then angepasst', () => {
    const copy = { ...OGRE, actions: [{ name: 'Knüppel', description: 'Trifft hart.', attack: null }] };

    expect(isUnadjusted(copy, OGRE)).toBe(false);
  });

  it('Given eine Kopie mit mehr Trefferpunkten, When verglichen, Then angepasst', () => {
    expect(isUnadjusted({ ...OGRE, hitPoints: 80 }, OGRE)).toBe(false);
  });
});
