import { describe, expect, it } from 'vitest';
import { NO_ARMOR } from '../armor/wornArmor';
import { freshCharacterState } from '../character/characterState';
import { type Feature, NO_MECHANICS, type WildShapeEffect } from '../compendium/feature';
import type { ResourcePool } from '../rest/resourcePool';
import { rulesetFor } from '../ruleset/rulesetFor';
import type { SheetInput } from '../sheet/sheetInput';
import { enterWildShape, isAllowedForm, transformationCost, type WildShapeRules } from './wildShape';
import { boostedLimits, wildShapeBoostsOf } from './wildShapeBoosts';
import type { WildShapeForm } from './wildShapeLimits';
import { computeWildShapeSheet, type WildShapeStatBlock } from './wildShapeSheet';

function aMoonFeature(name: string, ...effects: WildShapeEffect[]): Feature {
  return {
    id: `pack:test:${name}`,
    slug: name,
    source: 'srd51',
    edition: '2014',
    name,
    kind: 'subclassFeature',
    origin: 'Zirkel des Mondes',
    characterClass: 'druid',
    species: null,
    level: 2,
    featCategory: null,
    prerequisite: null,
    abilityIncrease: [],
    description: '',
    ...NO_MECHANICS,
    effects: effects.map((effect) => ({ target: 'wildShape', effect })),
  };
}

const circleForms = aMoonFeature('Zirkelgestalten', { kind: 'maxChallenge', divisor: 3, minimum: 1 });
const elemental = aMoonFeature('Elementare Tiergestalt', {
  kind: 'extraForms',
  names: ['Luftelementar', 'Erdelementar'],
  cost: 2,
});
const moon2024 = aMoonFeature(
  'Zirkelgestalten 2024',
  { kind: 'armorClass', base: 13, ability: 'wisdom' },
  { kind: 'temporaryHitPoints', perLevel: 3 },
  { kind: 'savingThrowBonus', ability: 'constitution', bonusFrom: 'wisdom' },
);

const ruleset2014 = rulesetFor('2014');

function limitsAt(level: number) {
  const limits = ruleset2014.wildShapeLimits(level);
  if (limits === null) {
    throw new Error('Testaufbau: Tiergestalt fehlt');
  }
  return limits;
}

const airElemental: WildShapeForm = {
  id: '2014:luftelementar',
  name: 'Luftelementar',
  type: 'elemental',
  challengeRating: 5,
  speeds: { walk: 0, fly: 27 },
  hitPoints: 90,
};

describe('boostedLimits', () => {
  it('Given Zirkelgestalten auf Druidenstufe 2, When die Grenzen berechnet werden, Then reicht der HG bis 1', () => {
    const limits = boostedLimits(limitsAt(2), { boosts: wildShapeBoostsOf([circleForms]), druidLevel: 2 });

    expect(limits.maxChallenge).toBe(1);
  });

  it('Given Zirkelgestalten auf Druidenstufe 9, When die Grenzen berechnet werden, Then reicht der HG bis 3', () => {
    const limits = boostedLimits(limitsAt(9), { boosts: wildShapeBoostsOf([circleForms]), druidLevel: 9 });

    expect(limits.maxChallenge).toBe(3);
  });

  it('Given Zirkelgestalten auf Stufe 2, When die Grenzen berechnet werden, Then bleiben Fliegen und Schwimmen verboten', () => {
    const limits = boostedLimits(limitsAt(2), { boosts: wildShapeBoostsOf([circleForms]), druidLevel: 2 });

    expect([limits.flying, limits.swimming]).toEqual([false, false]);
  });
});

describe('Elementare Tiergestalt', () => {
  const rules: WildShapeRules = {
    limits: limitsAt(10),
    creatures: 'beasts',
    extraForms: wildShapeBoostsOf([elemental]).extraForms,
  };
  const pool: ResourcePool = {
    kind: 'feature',
    id: 'druid.wildShape',
    name: 'Tiergestalt',
    maximum: 2,
    recharges: [{ on: 'shortRest', amount: 'all' }],
  };

  it('Given Elementare Tiergestalt, When ein Luftelementar mit HG 5 geprüft wird, Then ist er erlaubt', () => {
    expect(isAllowedForm(airElemental, rules)).toBe(true);
  });

  it('Given Elementare Tiergestalt, When die Kosten bestimmt werden, Then kostet der Luftelementar zwei Anwendungen', () => {
    expect(transformationCost(airElemental, rules)).toBe(2);
  });

  it('Given zwei Anwendungen, When sich der Druide in einen Luftelementar verwandelt, Then sind beide verbraucht', () => {
    const state = enterWildShape(freshCharacterState(60), {
      form: airElemental,
      rules,
      forms: [],
      pool,
      druidLevel: 10,
      temporaryHitPointsPerLevel: 1,
      ruleset: ruleset2014,
    });

    expect(state.resourcesUsed).toEqual({ 'druid.wildShape': 2 });
  });
});

describe('Zirkelgestalten nach 2024', () => {
  const boosts = wildShapeBoostsOf([moon2024]);

  it('Given Zirkelgestalten, When sich die Druidin der Stufe 3 verwandelt, Then erhält sie 9 temporäre TP', () => {
    const wolf: WildShapeForm = {
      ...airElemental,
      id: '2024:wolf',
      name: 'Wolf',
      type: 'beast',
      challengeRating: 0.25,
      speeds: { walk: 12 },
    };
    const state = enterWildShape(freshCharacterState(24), {
      form: wolf,
      rules: { limits: limitsAt(3), creatures: 'beasts', extraForms: [] },
      forms: [],
      pool: null,
      druidLevel: 3,
      temporaryHitPointsPerLevel: boosts.temporaryHitPointsPerLevel,
      ruleset: rulesetFor('2024'),
    });

    expect(state.temporaryHitPoints).toBe(9);
  });

  const druid: SheetInput = {
    abilityScores: { strength: 10, dexterity: 14, constitution: 14, intelligence: 10, wisdom: 17, charisma: 12 },
    classes: [{ name: 'Druide', level: 3, hitDie: 8 }],
    savingThrowProficiencies: ['intelligence', 'wisdom'],
    skillProficiencies: {},
    baseSpeed: 9,
    hitPointBase: 18,
    armorClassFormulas: [],
    features: [],
    resources: [],
    overrides: {},
    armor: NO_ARMOR,
    weaponEffects: [],
  };
  const rat: WildShapeStatBlock = {
    name: 'Ratte',
    abilities: { strength: 2, dexterity: 11, constitution: 9, intelligence: 2, wisdom: 10, charisma: 4 },
    armorClass: 10,
    speeds: { walk: 6 },
    savingThrows: { strength: -4, dexterity: 0, constitution: -1, intelligence: -4, wisdom: 0, charisma: -3 },
    skills: [],
    initiative: 0,
  };
  const shaped = computeWildShapeSheet(druid, {
    state: freshCharacterState(24),
    ruleset: rulesetFor('2024'),
    form: rat,
    boosts,
  });

  it('Given eine Ratte mit RK 10, When die Druidin mit Weisheit 17 sie annimmt, Then hat sie RK 16', () => {
    expect(shaped.armorClass).toBe(16);
  });

  it('Given verbesserte Zirkelgestalten, When die Druidin als Ratte einen KON-Rettungswurf macht, Then kommt ihr WEI-Modifikator dazu', () => {
    expect(shaped.savingThrows.constitution.modifier).toBe(2);
  });
});

describe('wildShapeBoostsOf mit Kampf-Tiergestalt', () => {
  it('Given Kampf-Tiergestalt, When die Wirkungen gesammelt werden, Then heilt ein Platz 1W8 je Grad', () => {
    const combat = aMoonFeature('Kampf-Tiergestalt', { kind: 'slotHealing', die: 8 });

    expect(wildShapeBoostsOf([circleForms, combat]).slotHealing).toEqual({ name: 'Kampf-Tiergestalt', die: 8 });
  });
});
