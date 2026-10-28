export interface DeathSaves {
  readonly successes: number;
  readonly failures: number;
}

export const NO_DEATH_SAVES: DeathSaves = { successes: 0, failures: 0 };

const REQUIRED = 3;

export type DeathSaveStatus = 'dying' | 'stable' | 'dead';

export function deathSaveStatus(saves: DeathSaves): DeathSaveStatus {
  if (saves.failures >= REQUIRED) {
    return 'dead';
  }
  return saves.successes >= REQUIRED ? 'stable' : 'dying';
}

export interface DeathSaveResult {
  readonly saves: DeathSaves;
  /** Eine natürliche 20 bringt die Kreatur mit 1 TP zurück. */
  readonly regainsHitPoint: boolean;
}

/** Ab 10 ein Erfolg, darunter ein Fehlschlag; eine natürliche 1 zählt doppelt. */
export function recordDeathSave(saves: DeathSaves, natural: number): DeathSaveResult {
  if (natural === 20) {
    return { saves: NO_DEATH_SAVES, regainsHitPoint: true };
  }
  if (natural >= 10) {
    return { saves: { ...saves, successes: Math.min(REQUIRED, saves.successes + 1) }, regainsHitPoint: false };
  }
  return { saves: addFailures(saves, natural === 1 ? 2 : 1), regainsHitPoint: false };
}

export function recordDamageWhileDown(saves: DeathSaves): DeathSaves {
  return addFailures(saves, 1);
}

export function recordCriticalHitWhileDown(saves: DeathSaves): DeathSaves {
  return addFailures(saves, 2);
}

function addFailures(saves: DeathSaves, count: number): DeathSaves {
  return { ...saves, failures: Math.min(REQUIRED, saves.failures + count) };
}
