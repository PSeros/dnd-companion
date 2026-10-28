import type { DiceExpression, DiceGroup, DiceTerm } from './diceExpression';

/**
 * Würfelt einen Würfel mit `sides` Seiten (1 … sides). Der Zufall wird von außen hereingereicht,
 * damit die Domain rein bleibt: in der App über den Port `RandomSource`, in Tests mit festen Werten.
 */
export type RollDie = (sides: number) => number;

export interface RolledTerm {
  readonly faces: readonly number[];
  /** Pro Würfel: zählt er zur Summe? (bei `kh`/`kl` nicht alle) */
  readonly kept: readonly boolean[];
  readonly subtotal: number;
}

export interface DiceRollResult {
  readonly terms: readonly RolledTerm[];
  readonly total: number;
}

export function rollDice(expression: DiceExpression, rollDie: RollDie): DiceRollResult {
  const terms = expression.terms.map((term) => rollTerm(term, rollDie));
  return { terms, total: terms.reduce((sum, term) => sum + term.subtotal, 0) };
}

function rollTerm(term: DiceTerm, rollDie: RollDie): RolledTerm {
  if (term.kind === 'modifier') {
    return { faces: [], kept: [], subtotal: term.value };
  }
  const faces = Array.from({ length: term.count }, () => rollDie(term.sides));
  const kept = keptDice(term, faces);
  const sum = faces.reduce((total, face, index) => (kept[index] ? total + face : total), 0);
  return { faces, kept, subtotal: term.sign * sum };
}

function keptDice(group: DiceGroup, faces: readonly number[]): boolean[] {
  if (group.keep === undefined) {
    return faces.map(() => true);
  }
  const direction = group.keep.which === 'highest' ? -1 : 1;
  const order = faces.map((face, index) => ({ face, index })).sort((a, b) => direction * (a.face - b.face));
  const keptIndices = new Set(order.slice(0, group.keep.count).map((entry) => entry.index));
  return faces.map((_, index) => keptIndices.has(index));
}

export const ROLL_MODES = ['normal', 'advantage', 'disadvantage'] as const;
export type RollMode = (typeof ROLL_MODES)[number];

export interface D20Roll {
  readonly mode: RollMode;
  readonly faces: readonly number[];
  /** Das zählende Ergebnis des W20 ohne Modifikatoren */
  readonly natural: number;
}

export function rollD20(mode: RollMode, rollDie: RollDie): D20Roll {
  if (mode === 'normal') {
    const face = rollDie(20);
    return { mode, faces: [face], natural: face };
  }
  const faces = [rollDie(20), rollDie(20)];
  return { mode, faces, natural: mode === 'advantage' ? Math.max(...faces) : Math.min(...faces) };
}

/** Vorteil und Nachteil heben sich auf, egal wie viele Quellen es jeweils gibt. */
export function combineRollModes(modes: readonly RollMode[]): RollMode {
  const advantage = modes.includes('advantage');
  const disadvantage = modes.includes('disadvantage');
  if (advantage === disadvantage) {
    return 'normal';
  }
  return advantage ? 'advantage' : 'disadvantage';
}
