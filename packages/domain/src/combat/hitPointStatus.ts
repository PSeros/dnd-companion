/** Grob, wie es einem Helden geht – in Dritteln der maximalen TP; `down` = 0 TP */
export type HitPointStatus = 'healthy' | 'wounded' | 'critical' | 'down';

const THIRDS = 3;
const TWO_THIRDS = 2;

export function hitPointStatus(current: number, maximum: number): HitPointStatus {
  if (current <= 0) {
    return 'down';
  }
  if (current * THIRDS > maximum * TWO_THIRDS) {
    return 'healthy';
  }
  return current * THIRDS > maximum ? 'wounded' : 'critical';
}
