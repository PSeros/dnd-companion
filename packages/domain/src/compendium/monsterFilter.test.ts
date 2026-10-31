import { describe, expect, it } from 'vitest';
import type { Monster } from './monster';
import { filterMonsters } from './monsterFilter';

function aMonster(changes: Partial<Monster> & Pick<Monster, 'name'>): Monster {
  return {
    id: `srd51:${changes.name}`,
    slug: changes.name,
    source: 'srd51',
    edition: '2014',
    typeText: 'Mittelgroßes Tier',
    sizes: ['medium'],
    type: 'beast',
    tags: [],
    swarmOf: null,
    alignment: 'gesinnungslos',
    armorClass: 10,
    armorClassNote: null,
    hitPoints: 1,
    hitDice: '1W8',
    speeds: { walk: 9 },
    hover: false,
    speedText: '9 m',
    abilities: { strength: 10, dexterity: 10, constitution: 10, intelligence: 10, wisdom: 10, charisma: 10 },
    savingThrows: { strength: 0, dexterity: 0, constitution: 0, intelligence: 0, wisdom: 0, charisma: 0 },
    skills: [],
    initiative: 0,
    vulnerabilities: null,
    resistances: null,
    immunities: null,
    conditionImmunities: null,
    senses: null,
    passivePerception: 10,
    languages: null,
    gear: null,
    challengeRating: 0,
    experience: 10,
    lairExperience: null,
    proficiencyBonus: 2,
    traits: [],
    actions: [],
    bonusActions: [],
    reactions: [],
    legendaryActionsIntro: null,
    legendaryActions: [],
    description: '',
    ...changes,
  };
}

const wolf = aMonster({ name: 'Wolf', challengeRating: 0.25 });
const brownBear = aMonster({ name: 'Braunbär', sizes: ['large'], challengeRating: 1 });
const aboleth = aMonster({ name: 'Aboleth', type: 'aberration', sizes: ['large'], challengeRating: 10 });

describe('filterMonsters', () => {
  it('Given Tiere und eine Aberration, When nur Tiere gefragt sind, Then bleiben Braunbär und Wolf', () => {
    const result = filterMonsters([wolf, brownBear, aboleth], { types: ['beast'] });

    expect(result.map((monster) => monster.name)).toEqual(['Braunbär', 'Wolf']);
  });

  it('Given verschiedene Herausforderungsgrade, When höchstens HG 1 gefragt ist, Then fehlt der Aboleth', () => {
    const result = filterMonsters([wolf, brownBear, aboleth], { maxChallenge: 1 });

    expect(result.map((monster) => monster.name)).toEqual(['Braunbär', 'Wolf']);
  });

  it('Given verschiedene Herausforderungsgrade, When mindestens HG 1 gefragt ist, Then fehlt der Wolf', () => {
    const result = filterMonsters([wolf, brownBear, aboleth], { minChallenge: 1 });

    expect(result.map((monster) => monster.name)).toEqual(['Aboleth', 'Braunbär']);
  });

  it('Given eine Kreatur mit zwei möglichen Größen, When nach einer davon gefiltert wird, Then gehört sie dazu', () => {
    const noble = aMonster({ name: 'Adeliger', type: 'humanoid', sizes: ['small', 'medium'] });

    const result = filterMonsters([noble, brownBear], { sizes: ['small'] });

    expect(result.map((monster) => monster.name)).toEqual(['Adeliger']);
  });

  it('Given eine Suche, When sie einen Namensanfang trifft, Then steht dieser Treffer vorn', () => {
    const result = filterMonsters([aMonster({ name: 'Riesenwolf' }), wolf], { query: 'wolf' });

    expect(result.map((monster) => monster.name)).toEqual(['Wolf', 'Riesenwolf']);
  });
});
