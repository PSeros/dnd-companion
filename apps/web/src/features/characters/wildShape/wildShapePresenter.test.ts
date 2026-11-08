import { describe, expect, it } from 'vitest';
import { formTile, limitsModel, missingFormName } from './wildShapePresenter';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key}(${Object.values(values).join(',')})`;

const panther = {
  id: '2014:panther',
  name: 'Panther',
  type: 'beast' as const,
  typeText: 'Mittelgroßes Tier',
  challengeRating: 0.25,
  armorClass: 12,
  hitPoints: 13,
  speeds: { walk: 15, climb: 12 },
};

const rules = {
  limits: { maxChallenge: 0.25, flying: false, swimming: false, knownForms: null, hours: 1 },
  creatures: 'beasts' as const,
  extraForms: [{ names: ['Erdelementar'], cost: 2 }],
};

describe('formTile', () => {
  it('Given ein Panther, When die Kachel entsteht, Then nennt sie Bewegung samt Klettern', () => {
    expect(formTile(panther, { t, rules }).speeds).toEqual({ walk: 15, climb: 12 });
  });
});

describe('formTile – Kosten', () => {
  it('Given Elementare Tiergestalt, When die Kachel eines Erdelementars entsteht, Then kostet er zwei Anwendungen', () => {
    const earth = {
      ...panther,
      id: '2014:erdelementar',
      name: 'Erdelementar',
      type: 'elemental' as const,
      challengeRating: 5,
    };

    expect(formTile(earth, { t, rules }).cost).toBe(2);
  });
});

describe('limitsModel', () => {
  it('Given Stufe 2 nach 2014, When die Grenzen beschriftet werden, Then sind Fliegen und Schwimmen verboten', () => {
    const model = limitsModel({ maxChallenge: 0.25, flying: false, swimming: false, knownForms: null, hours: 1 }, t);

    expect(model).toEqual({
      challenge: 'characters.wildShape.maxChallenge(1/4)',
      forbidden: ['monsters.movement.fly', 'monsters.movement.swim'],
    });
  });
});

describe('missingFormName', () => {
  it('Given eine fehlende Gestalt, When ihr Name gebraucht wird, Then dient die Kennung ohne Regelversion', () => {
    expect(missingFormName('2014:riesenspinne')).toBe('riesenspinne');
  });
});
