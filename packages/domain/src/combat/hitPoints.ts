export interface HitPoints {
  readonly current: number;
  readonly maximum: number;
  readonly temporary: number;
}

export interface DamageOutcome {
  readonly hitPoints: HitPoints;
  readonly absorbedByTemporary: number;
  /** Die Trefferpunkte sind durch diesen Schaden auf 0 gefallen. */
  readonly droppedToZero: boolean;
  /** Schaden bei 0 TP – kostet einen Fehlschlag beim Todesrettungswurf. */
  readonly damagedWhileDown: boolean;
  /** Massiver Schaden: Der Restschaden über 0 TP erreicht das Trefferpunktemaximum. */
  readonly instantDeath: boolean;
}

/** Temporäre TP fangen Schaden zuerst ab; Resistenzen sind vorher anzuwenden (siehe `damageAfterDefenses`). */
export function takeDamage(hitPoints: HitPoints, amount: number): DamageOutcome {
  const absorbedByTemporary = Math.min(hitPoints.temporary, amount);
  const damage = amount - absorbedByTemporary;
  const wasDown = hitPoints.current === 0;
  const excess = wasDown ? damage : Math.max(0, damage - hitPoints.current);
  const current = Math.max(0, hitPoints.current - damage);
  return {
    hitPoints: { ...hitPoints, current, temporary: hitPoints.temporary - absorbedByTemporary },
    absorbedByTemporary,
    droppedToZero: !wasDown && current === 0,
    damagedWhileDown: wasDown && damage > 0,
    instantDeath: current === 0 && damage > 0 && excess >= hitPoints.maximum,
  };
}

export function heal(hitPoints: HitPoints, amount: number): HitPoints {
  return { ...hitPoints, current: Math.min(hitPoints.maximum, hitPoints.current + amount) };
}

/** Wie viel noch fehlt, bis die Hälfte des Maximums erreicht ist; darüber 0 */
export function healableToHalf({ current, maximum }: Pick<HitPoints, 'current' | 'maximum'>): number {
  return Math.max(0, Math.floor(maximum / 2) - current);
}

/** Temporäre TP stapeln nicht: Es zählt der höhere Wert. */
export function grantTemporaryHitPoints(hitPoints: HitPoints, amount: number): HitPoints {
  return { ...hitPoints, temporary: Math.max(hitPoints.temporary, amount) };
}
