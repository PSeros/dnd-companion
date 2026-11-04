import { describe, expect, it } from 'vitest';
import { type CharacterState, freshCharacterState } from '../character/characterState';
import type { ResourcePool } from '../rest/resourcePool';
import { NotEnoughResourceError } from '../rest/resourcePool';
import { rulesetFor } from '../ruleset/rulesetFor';
import {
  castingBlockedByWildShape,
  enterWildShape,
  isAllowedForm,
  leaveWildShape,
  type Transformation,
  WildShapeError,
  type WildShapeRules,
  withWildShapeForm,
  withoutWildShapeForm,
} from './wildShape';
import type { WildShapeForm } from './wildShapeLimits';

const wolf: WildShapeForm = {
  id: '2014:wolf',
  name: 'Wolf',
  type: 'beast',
  challengeRating: 0.25,
  speeds: { walk: 12 },
  hitPoints: 11,
};
const crocodile: WildShapeForm = {
  ...wolf,
  id: '2014:krokodil',
  name: 'Krokodil',
  challengeRating: 0.5,
  speeds: { walk: 6, swim: 9 },
};
const eagle: WildShapeForm = {
  ...wolf,
  id: '2014:adler',
  name: 'Adler',
  challengeRating: 0,
  speeds: { walk: 3, fly: 18 },
};
const sprite: WildShapeForm = { ...wolf, id: '2014:kobold', name: 'Kobold', type: 'humanoid', challengeRating: 0.125 };

const ruleset2014 = rulesetFor('2014');
const ruleset2024 = rulesetFor('2024');

function rulesAt(level: number, edition: '2014' | '2024' = '2014'): WildShapeRules {
  const limits = rulesetFor(edition).wildShapeLimits(level);
  if (limits === null) {
    throw new Error('Testaufbau: Tiergestalt fehlt');
  }
  return { limits, creatures: 'beasts', extraForms: [] };
}

const pool: ResourcePool = {
  kind: 'feature',
  id: 'druid.wildShape',
  name: 'Tiergestalt',
  maximum: 2,
  recharges: [{ on: 'shortRest', amount: 'all' }],
};

const rested: CharacterState = { ...freshCharacterState(24), temporaryHitPoints: 0 };

function transformation(changes: Partial<Transformation> = {}): Transformation {
  return {
    form: wolf,
    rules: rulesAt(3),
    forms: [],
    pool,
    druidLevel: 3,
    temporaryHitPointsPerLevel: 1,
    ruleset: ruleset2014,
    ...changes,
  };
}

describe('wildShapeLimits', () => {
  it('Given Druidenstufe 1, When die Grenzen berechnet werden, Then gibt es noch keine Tiergestalt', () => {
    expect(ruleset2014.wildShapeLimits(1)).toBeNull();
  });

  it('Given 2014 auf Stufe 3, When die Grenzen berechnet werden, Then HG 1/4 ohne Fliegen und Schwimmen für 1 Stunde', () => {
    const limits = ruleset2014.wildShapeLimits(3);

    expect(limits).toEqual({ maxChallenge: 0.25, flying: false, swimming: false, knownForms: null, hours: 1 });
  });

  it('Given 2024 auf Stufe 4, When die Grenzen berechnet werden, Then sechs bekannte Gestalten bis HG 1/2 ohne Fliegen', () => {
    const limits = ruleset2024.wildShapeLimits(4);

    expect(limits).toEqual({ maxChallenge: 0.5, flying: false, swimming: true, knownForms: 6, hours: 2 });
  });

  it('Given 2024 auf Stufe 8, When die Grenzen berechnet werden, Then darf die Gestalt fliegen', () => {
    expect(ruleset2024.wildShapeLimits(8)?.flying).toBe(true);
  });
});

describe('isAllowedForm', () => {
  it('Given 2014 Stufe 3, When ein Krokodil geprüft wird, Then ist es zu stark und schwimmt', () => {
    expect(isAllowedForm(crocodile, rulesAt(3))).toBe(false);
  });

  it('Given 2014 Stufe 4, When ein Krokodil geprüft wird, Then ist es erlaubt', () => {
    expect(isAllowedForm(crocodile, rulesAt(4))).toBe(true);
  });

  it('Given Stufe 4, When ein Adler geprüft wird, Then ist Fliegen noch verboten', () => {
    expect(isAllowedForm(eagle, rulesAt(4))).toBe(false);
  });

  it('Given nur Tiere, When ein Humanoide geprüft wird, Then ist er nicht erlaubt', () => {
    expect(isAllowedForm(sprite, rulesAt(3))).toBe(false);
  });

  it('Given das Abenteuer erlaubt alle Kreaturen, When ein Humanoide geprüft wird, Then ist er erlaubt', () => {
    expect(isAllowedForm(sprite, { ...rulesAt(3), creatures: 'anyCreature' })).toBe(true);
  });
});

describe('bekannte Gestalten und Favoriten', () => {
  it('Given 2014 ohne Obergrenze, When ein Favorit dazukommt, Then steht er in der Liste', () => {
    const forms = withWildShapeForm(['2014:panther'], { form: wolf, rules: rulesAt(3) });

    expect(forms).toEqual(['2014:panther', '2014:wolf']);
  });

  it('Given 2024 mit vier bekannten Gestalten, When eine fünfte dazukommen soll, Then ist kein Platz mehr', () => {
    const change = () =>
      withWildShapeForm(['a', 'b', 'c', 'd'], { form: { ...wolf, id: '2024:wolf' }, rules: rulesAt(2, '2024') });

    expect(change).toThrow(new WildShapeError('tooManyForms'));
  });

  it('Given eine nicht erlaubte Gestalt, When sie gemerkt werden soll, Then wird das abgelehnt', () => {
    const change = () => withWildShapeForm([], { form: crocodile, rules: rulesAt(3) });

    expect(change).toThrow(new WildShapeError('notAllowed'));
  });

  it('Given eine gemerkte Gestalt, When sie entfernt wird, Then fehlt sie in der Liste', () => {
    expect(withoutWildShapeForm(['2014:wolf', '2014:panther'], '2014:wolf')).toEqual(['2014:panther']);
  });
});

describe('enterWildShape', () => {
  it('Given 2014, When sich der Druide in einen Wolf verwandelt, Then übernimmt er dessen Trefferpunkte', () => {
    const state = enterWildShape(rested, transformation());

    expect(state.wildShape).toEqual({ formId: '2014:wolf', name: 'Wolf', hitPoints: { current: 11, maximum: 11 } });
  });

  it('Given zwei Anwendungen, When sich der Druide verwandelt, Then ist eine verbraucht', () => {
    const state = enterWildShape(rested, transformation());

    expect(state.resourcesUsed).toEqual({ 'druid.wildShape': 1 });
  });

  it('Given keine Anwendung mehr, When sich der Druide verwandeln will, Then geht das nicht', () => {
    const spent = { ...rested, resourcesUsed: { 'druid.wildShape': 2 } };

    expect(() => enterWildShape(spent, transformation())).toThrow(NotEnoughResourceError);
  });

  it('Given unbegrenzte Anwendungen, When sich der Druide verwandelt, Then wird nichts verbraucht', () => {
    const state = enterWildShape(rested, transformation({ pool: null }));

    expect(state.resourcesUsed).toEqual({});
  });

  it('Given 2024 auf Stufe 4, When sich die Druidin in eine bekannte Gestalt verwandelt, Then erhält sie 4 temporäre TP', () => {
    const wolf2024 = { ...wolf, id: '2024:wolf' };
    const state = enterWildShape(
      rested,
      transformation({
        form: wolf2024,
        forms: ['2024:wolf'],
        rules: rulesAt(4, '2024'),
        druidLevel: 4,
        ruleset: ruleset2024,
      }),
    );

    expect([state.temporaryHitPoints, state.wildShape?.hitPoints]).toEqual([4, null]);
  });

  it('Given 2024, When sich die Druidin in eine unbekannte Gestalt verwandeln will, Then geht das nicht', () => {
    const change = () =>
      enterWildShape(rested, transformation({ rules: rulesAt(4, '2024'), druidLevel: 4, ruleset: ruleset2024 }));

    expect(change).toThrow(new WildShapeError('unknownForm'));
  });

  it('Given 2024 mit mehr temporären TP, When sich die Druidin verwandelt, Then bleibt der höhere Wert', () => {
    const shielded = { ...rested, temporaryHitPoints: 9 };
    const state = enterWildShape(
      shielded,
      transformation({ forms: ['2014:wolf'], rules: rulesAt(4, '2024'), druidLevel: 4, ruleset: ruleset2024 }),
    );

    expect(state.temporaryHitPoints).toBe(9);
  });
});

describe('leaveWildShape', () => {
  it('Given ein verwandelter Druide, When er sich zurückverwandelt, Then ist er wieder in eigener Gestalt', () => {
    const shaped = enterWildShape(rested, transformation());

    expect(leaveWildShape(shaped).wildShape).toBeNull();
  });

  it('Given ein Druide in eigener Gestalt, When er sich zurückverwandeln will, Then gibt es nichts zurückzuverwandeln', () => {
    expect(() => leaveWildShape(rested)).toThrow(new WildShapeError('notTransformed'));
  });
});

describe('castingBlockedByWildShape', () => {
  const shaped = enterWildShape(rested, transformation());

  it('Given ein verwandelter Druide der Stufe 3, When er zaubern will, Then ist das gesperrt', () => {
    expect(castingBlockedByWildShape(shaped, 3)).toBe(true);
  });

  it('Given ein verwandelter Druide der Stufe 18, When er zaubern will, Then erlaubt „In Tiergestalt zaubern“ es', () => {
    expect(castingBlockedByWildShape(shaped, 18)).toBe(false);
  });
});
