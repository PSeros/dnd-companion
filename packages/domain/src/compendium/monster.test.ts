import { describe, expect, it } from 'vitest';
import {
  challengeRatingText,
  experienceForChallenge,
  parseChallengeRating,
  proficiencyBonusForChallenge,
} from './monster';

describe('challengeRatingText', () => {
  it('Given einen Bruchteil, When er geschrieben wird, Then wie im Regelwerk', () => {
    expect(challengeRatingText(0.125)).toBe('1/8');
  });

  it('Given einen ganzen Herausforderungsgrad, When er geschrieben wird, Then als Zahl', () => {
    expect(challengeRatingText(21)).toBe('21');
  });
});

describe('parseChallengeRating', () => {
  it('Given „1/4“, When gelesen, Then 0,25', () => {
    expect(parseChallengeRating('1/4')).toBe(0.25);
  });

  it('Given eine ganze Zahl, When gelesen, Then diese Zahl', () => {
    expect(parseChallengeRating('10')).toBe(10);
  });

  it('Given „−“ wie bei beschworenen Kreaturen, When gelesen, Then null', () => {
    expect(parseChallengeRating('−')).toBeNull();
  });
});

describe('proficiencyBonusForChallenge', () => {
  it('Given HG 4, When der Übungsbonus bestimmt wird, Then +2', () => {
    expect(proficiencyBonusForChallenge(4)).toBe(2);
  });

  it('Given HG 5, When der Übungsbonus bestimmt wird, Then +3', () => {
    expect(proficiencyBonusForChallenge(5)).toBe(3);
  });

  it('Given HG 1/8, When der Übungsbonus bestimmt wird, Then +2', () => {
    expect(proficiencyBonusForChallenge(0.125)).toBe(2);
  });

  it('Given HG 30, When der Übungsbonus bestimmt wird, Then +9', () => {
    expect(proficiencyBonusForChallenge(30)).toBe(9);
  });
});

describe('experienceForChallenge', () => {
  it('Given HG 1/4, When die Erfahrungspunkte bestimmt werden, Then 50', () => {
    expect(experienceForChallenge(0.25)).toBe(50);
  });

  it('Given HG 30, When die Erfahrungspunkte bestimmt werden, Then 155000', () => {
    expect(experienceForChallenge(30)).toBe(155000);
  });

  it('Given keinen Herausforderungsgrad, When die Erfahrungspunkte bestimmt werden, Then 0', () => {
    expect(experienceForChallenge(0.3)).toBe(0);
  });
});
