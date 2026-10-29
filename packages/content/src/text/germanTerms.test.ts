import { SKILLS } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { abilitiesIn, firstAbilityIn, hitDieIn, metersIn, skillChoiceIn } from './germanTerms';

describe('abilitiesIn', () => {
  it('erkennt Attribute auch in zusammengesetzten Wörtern und ordnet sie wie den Charakterbogen', () => {
    expect(abilitiesIn('Dein Charismawert steigt um 2 und dein Stärkewert um 1.')).toEqual(['strength', 'charisma']);
  });
});

describe('firstAbilityIn', () => {
  it('nimmt das zuerst genannte Attribut', () => {
    expect(
      firstAbilityIn('… ist deine Intelligenz, da du deine Zauber durch Studium lernst, nicht durch Charisma'),
    ).toBe('intelligence');
  });
});

describe('skillChoiceIn', () => {
  it('liest Anzahl und Auswahl, auch mit dem Namen „Medizin“ aus dem SRD 5.1', () => {
    expect(skillChoiceIn('Wähle zwei aus Arkane Kunde, Geschichte, Medizin und Religion')).toEqual({
      count: 2,
      options: ['arcana', 'history', 'medicine', 'religion'],
    });
  });

  it('lässt ohne genannte Fertigkeit alle zur Wahl', () => {
    expect(skillChoiceIn('Drei beliebige deiner Wahl')).toEqual({ count: 3, options: SKILLS });
  });
});

describe('metersIn', () => {
  it.each([
    ['Deine Grundbewegungsrate beträgt neun Meter.', 9],
    ['Deine Grundbewegungsrate beträgt 7,5 Meter.', 7.5],
    ['10,5 m', 10.5],
  ])('%s → %d', (text, meters) => {
    expect(metersIn(text)).toBe(meters);
  });
});

describe('hitDieIn', () => {
  it('liest den Trefferwürfel', () => {
    expect(hitDieIn('1W12 pro Barbarenstufe')).toBe(12);
  });
});
