const MAX_AMOUNT = 1000;

/** Ein eingetippter Betrag (Schaden, Heilung, temporäre TP); null, solange er nicht passt */
export function parseAmount(text: string): number | null {
  return parseWithin(text, MAX_AMOUNT);
}

/** Ein eingetippter Würfelwurf von 1 bis zur Seitenzahl */
export function parseRoll(text: string, sides: number): number | null {
  return parseWithin(text, sides);
}

function parseWithin(text: string, maximum: number): number | null {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  return value >= 1 && value <= maximum ? value : null;
}
