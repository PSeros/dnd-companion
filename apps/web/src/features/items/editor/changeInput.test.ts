import { describe, expect, it } from 'vitest';
import { changeOf, START_INPUT } from './changeInput';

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
});
