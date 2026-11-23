import { describe, expect, it } from 'vitest';
import { changeOf, START_INPUT, withKind } from './changeInput';

describe('changeOf', () => {
  it('macht aus „1w4“ auf Rettungswürfe einen Würfelbonus wie Segnen', () => {
    expect(changeOf({ ...START_INPUT, kind: 'd20Dice', dice: '1w4' })).toEqual({
      kind: 'd20Dice',
      scope: { test: 'savingThrow' },
      dice: '1W4',
    });
  });

  it('nimmt keine Würfel in fremder Schreibweise', () => {
    expect(changeOf({ ...START_INPUT, kind: 'd20Dice', dice: '1d4' })).toBeNull();
  });

  it('gibt Fliegen so schnell wie zu Fuß', () => {
    expect(changeOf({ ...START_INPUT, kind: 'movement', speed: 'walking' })).toEqual({
      kind: 'movement',
      mode: 'fly',
      value: 'walking',
    });
  });

  it('liest Meter mit deutschem Komma', () => {
    expect(changeOf({ ...START_INPUT, kind: 'sense', speed: '4,5' })).toEqual({
      kind: 'sense',
      sense: 'darkvision',
      value: 4.5,
    });
  });

  it('gibt Zusatzwürfel ohne Schadensart in der Art der Waffe', () => {
    expect(changeOf({ ...START_INPUT, kind: 'weaponDamageDice', dice: '1W6' })).toEqual({
      kind: 'weaponDamageDice',
      dice: '1W6',
      damageType: null,
    });
  });

  it('Given Stärke +2 mit Höchstwert 20, When hinzugefügt wird, Then gilt die Obergrenze', () => {
    const change = changeOf({ ...START_INPUT, stat: 'strength', value: '2', maximum: '20' });

    expect(change).toEqual({ kind: 'stat', stat: 'strength', operation: 'add', value: 2, maximum: 20 });
  });

  it('Given ein Höchstwert bei „wird“, When hinzugefügt wird, Then fällt er weg', () => {
    const change = changeOf({ ...START_INPUT, stat: 'strength', operation: 'set', value: '19', maximum: '20' });

    expect(change).toEqual({ kind: 'stat', stat: 'strength', operation: 'set', value: 19 });
  });

  it('Given Vorteil nur gegen Gift, When hinzugefügt wird, Then steht Gift im Geltungsbereich', () => {
    const change = changeOf({ ...START_INPUT, kind: 'rollMode', against: 'poison' });

    expect(change).toEqual({ kind: 'rollMode', scope: { test: 'savingThrow', against: 'poison' }, mode: 'advantage' });
  });

  it('Given +14 Hieb gegen Konstrukte bei natürlicher 20, When hinzugefügt wird, Then ist es ein Hinweis am Angriff', () => {
    const change = changeOf({
      ...START_INPUT,
      kind: 'weaponDamageDice',
      dice: '14',
      weaponDamageType: 'slashing',
      creature: 'constructs',
      onNatural20: true,
    });

    expect(change).toEqual({
      kind: 'weaponDamageDice',
      dice: '14',
      damageType: 'slashing',
      against: 'constructs',
      onNatural20: true,
    });
  });

  it('Given +1 auf Wahrnehmung, When hinzugefügt wird, Then gilt der Bonus nur für die Fertigkeit', () => {
    const change = changeOf({
      ...START_INPUT,
      kind: 'd20Bonus',
      test: 'abilityCheck',
      ability: 'wisdom',
      skill: 'perception',
    });

    expect(change).toEqual({ kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'perception' }, amount: 1 });
  });

  it('Given eine Fertigkeit bei Rettungswürfen, When hinzugefügt wird, Then fällt sie weg', () => {
    const change = changeOf({ ...START_INPUT, kind: 'd20Bonus', test: 'savingThrow', skill: 'perception' });

    expect(change).toEqual({ kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 });
  });

  it('Given der Wechsel zu „Kritischer Bereich“, When hinzugefügt wird, Then ist es kritisch ab 19', () => {
    const change = changeOf(withKind(START_INPUT, 'criticalRange'));

    expect(change).toEqual({ kind: 'criticalRange', minimum: 19 });
  });

  it('Given W20 mindestens 21, When hinzugefügt werden soll, Then geht es nicht', () => {
    const change = changeOf({ ...START_INPUT, kind: 'minimumRoll', value: '21' });

    expect(change).toBeNull();
  });
});
