import { describe, expect, it } from 'vitest';
import {
  deathSaveStatus,
  NO_DEATH_SAVES,
  recordCriticalHitWhileDown,
  recordDamageWhileDown,
  recordDeathSave,
} from './deathSaves';

describe('recordDeathSave', () => {
  it('zählt ab 10 einen Erfolg', () => {
    expect(recordDeathSave(NO_DEATH_SAVES, 10).saves).toEqual({ successes: 1, failures: 0 });
  });

  it('zählt unter 10 einen Fehlschlag', () => {
    expect(recordDeathSave(NO_DEATH_SAVES, 9).saves).toEqual({ successes: 0, failures: 1 });
  });

  it('zählt eine natürliche 1 als zwei Fehlschläge', () => {
    expect(recordDeathSave(NO_DEATH_SAVES, 1).saves).toEqual({ successes: 0, failures: 2 });
  });

  it('bringt die Kreatur bei einer natürlichen 20 mit 1 TP zurück', () => {
    expect(recordDeathSave({ successes: 1, failures: 2 }, 20)).toEqual({
      saves: NO_DEATH_SAVES,
      regainsHitPoint: true,
    });
  });

  it('zählt nicht über drei Fehlschläge hinaus', () => {
    expect(recordDeathSave({ successes: 0, failures: 2 }, 1).saves.failures).toBe(3);
  });
});

describe('Schaden bei 0 Trefferpunkten', () => {
  it('kostet einen Fehlschlag', () => {
    expect(recordDamageWhileDown(NO_DEATH_SAVES).failures).toBe(1);
  });

  it('kostet bei einem kritischen Treffer zwei Fehlschläge', () => {
    expect(recordCriticalHitWhileDown(NO_DEATH_SAVES).failures).toBe(2);
  });
});

describe('deathSaveStatus', () => {
  it.each([
    [{ successes: 2, failures: 2 }, 'dying'],
    [{ successes: 3, failures: 1 }, 'stable'],
    [{ successes: 1, failures: 3 }, 'dead'],
  ] as const)('%j ist %s', (saves, expected) => {
    expect(deathSaveStatus(saves)).toBe(expected);
  });
});
