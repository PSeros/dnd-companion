export interface DiceGroup {
  readonly kind: 'dice';
  readonly sign: 1 | -1;
  readonly count: number;
  readonly sides: number;
  /** Nur die höchsten bzw. niedrigsten Würfel zählen, z. B. `4W6kh3`. */
  readonly keep?: { readonly which: 'highest' | 'lowest'; readonly count: number };
}

export interface FlatModifier {
  readonly kind: 'modifier';
  readonly value: number;
}

export type DiceTerm = DiceGroup | FlatModifier;

/** Würfelausdruck wie `2W6+3`; „W“ und „d“ sind gleichwertig. */
export interface DiceExpression {
  readonly terms: readonly DiceTerm[];
}

export class InvalidDiceExpressionError extends Error {
  constructor(text: string) {
    super(`Ungültiger Würfelausdruck: „${text}“`);
    this.name = 'InvalidDiceExpressionError';
  }
}

/** Obergrenzen schützen den Server vor Ausdrücken wie `100000W6`. */
const MAX_DICE_PER_GROUP = 100;
const MAX_SIDES = 1000;

const TERM = /([+-])(?:(\d*)[wd](\d+)(?:k([hl])(\d+))?|(\d+))/y;

export function parseDiceExpression(text: string): DiceExpression {
  const compact = text.replace(/\s+/g, '').toLowerCase();
  const signed = /^[+-]/.test(compact) ? compact : `+${compact}`;
  const term = new RegExp(TERM);
  const terms: DiceTerm[] = [];
  for (let match = term.exec(signed); match !== null; match = term.exec(signed)) {
    terms.push(toTerm(match, text));
    if (term.lastIndex === signed.length) {
      return { terms };
    }
  }
  throw new InvalidDiceExpressionError(text);
}

function toTerm(match: RegExpExecArray, text: string): DiceTerm {
  const [, sign, count, sides, keepWhich, keepCount, flat] = match;
  if (flat !== undefined) {
    return { kind: 'modifier', value: sign === '-' ? -Number(flat) : Number(flat) };
  }
  const group: DiceGroup = {
    kind: 'dice',
    sign: sign === '-' ? -1 : 1,
    count: count === '' || count === undefined ? 1 : Number(count),
    sides: Number(sides),
    ...(keepWhich === undefined ? {} : { keep: keepRule(keepWhich, Number(keepCount)) }),
  };
  assertPlausible(group, text);
  return group;
}

function keepRule(which: string, count: number): DiceGroup['keep'] {
  return { which: which === 'h' ? 'highest' : 'lowest', count };
}

function assertPlausible(group: DiceGroup, text: string): void {
  const validCount = group.count >= 1 && group.count <= MAX_DICE_PER_GROUP;
  const validSides = group.sides >= 1 && group.sides <= MAX_SIDES;
  const validKeep = group.keep === undefined || (group.keep.count >= 1 && group.keep.count <= group.count);
  if (!validCount || !validSides || !validKeep) {
    throw new InvalidDiceExpressionError(text);
  }
}

export function formatDiceExpression(expression: DiceExpression): string {
  const text = expression.terms.map(formatTerm).join('');
  return text.startsWith('+') ? text.slice(1) : text;
}

function formatTerm(term: DiceTerm): string {
  if (term.kind === 'modifier') {
    return term.value < 0 ? `${term.value}` : `+${term.value}`;
  }
  const keep = term.keep === undefined ? '' : `k${term.keep.which === 'highest' ? 'h' : 'l'}${term.keep.count}`;
  return `${term.sign < 0 ? '-' : '+'}${term.count}W${term.sides}${keep}`;
}

/** Ein kritischer Treffer würfelt die Schadenswürfel doppelt; Modifikatoren zählen nur einmal. */
export function criticalHitDice(expression: DiceExpression): DiceExpression {
  return {
    terms: expression.terms.map((term) =>
      term.kind === 'dice'
        ? {
            ...term,
            count: term.count * 2,
            ...(term.keep === undefined ? {} : { keep: { ...term.keep, count: term.keep.count * 2 } }),
          }
        : term,
    ),
  };
}
