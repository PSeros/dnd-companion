import { describe, expect, it } from 'vitest';
import { grantTemporaryHitPoints, heal, type HitPoints, takeDamage } from './hitPoints';

const hitPoints = (current: number, temporary = 0, maximum = 30): HitPoints => ({ current, maximum, temporary });

describe('takeDamage', () => {
  it('zieht Schaden von den Trefferpunkten ab', () => {
    expect(takeDamage(hitPoints(20), 7).hitPoints).toEqual(hitPoints(13));
  });

  it('verbraucht zuerst temporäre Trefferpunkte', () => {
    const outcome = takeDamage(hitPoints(20, 5), 7);

    expect(outcome.hitPoints).toEqual(hitPoints(18, 0));
  });

  it('meldet, wie viel die temporären Trefferpunkte abgefangen haben', () => {
    expect(takeDamage(hitPoints(20, 5), 3).absorbedByTemporary).toBe(3);
  });

  it('senkt die Trefferpunkte nicht unter 0', () => {
    expect(takeDamage(hitPoints(5), 12).hitPoints.current).toBe(0);
  });

  it('meldet das Fallen auf 0 Trefferpunkte', () => {
    expect(takeDamage(hitPoints(5), 12).droppedToZero).toBe(true);
  });

  it('tötet sofort, wenn der Restschaden das Trefferpunktemaximum erreicht', () => {
    expect(takeDamage(hitPoints(6, 0, 12), 18).instantDeath).toBe(true);
  });

  it('tötet nicht sofort, wenn der Restschaden unter dem Maximum bleibt', () => {
    expect(takeDamage(hitPoints(6, 0, 12), 17).instantDeath).toBe(false);
  });

  it('meldet Schaden bei 0 Trefferpunkten für den Todesrettungswurf', () => {
    expect(takeDamage(hitPoints(0), 4).damagedWhileDown).toBe(true);
  });

  it('tötet bei 0 Trefferpunkten sofort, wenn der Schaden das Maximum erreicht', () => {
    expect(takeDamage(hitPoints(0, 0, 12), 12).instantDeath).toBe(true);
  });
});

describe('heal', () => {
  it('heilt höchstens bis zum Trefferpunktemaximum', () => {
    expect(heal(hitPoints(25), 10).current).toBe(30);
  });
});

describe('grantTemporaryHitPoints', () => {
  it('behält den höheren Wert, statt zu addieren', () => {
    expect(grantTemporaryHitPoints(hitPoints(20, 8), 5).temporary).toBe(8);
  });

  it('ersetzt niedrigere temporäre Trefferpunkte', () => {
    expect(grantTemporaryHitPoints(hitPoints(20, 3), 5).temporary).toBe(5);
  });
});
