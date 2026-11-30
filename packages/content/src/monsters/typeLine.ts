import type { CreatureSize, CreatureType } from '@dnd/domain';

/** Die Typzeile eines Werteblocks: „Mittelgroßer Humanoide (Mensch, Gestaltwandler), rechtschaffen böse“ */
export interface MonsterTypeLine {
  readonly typeText: string;
  readonly sizes: readonly CreatureSize[];
  readonly type: CreatureType;
  readonly tags: readonly string[];
  readonly swarmOf: CreatureSize | null;
  readonly alignment: string;
}

const SIZE_STEMS: readonly (readonly [string, CreatureSize])[] = [
  ['winzig', 'tiny'],
  ['klein', 'small'],
  ['mittelgroß', 'medium'],
  ['groß', 'large'],
  ['riesig', 'huge'],
  ['gigantisch', 'gargantuan'],
];

const TYPE_WORDS: readonly (readonly [RegExp, CreatureType])[] = [
  [/^aberration/i, 'aberration'],
  [/^tiere?$/i, 'beast'],
  [/^celestisch/i, 'celestial'],
  [/^konstrukt/i, 'construct'],
  [/^drache/i, 'dragon'],
  [/^elementar/i, 'elemental'],
  [/^feenwesen/i, 'fey'],
  [/^unhold/i, 'fiend'],
  [/^riese$/i, 'giant'],
  [/^humanoide/i, 'humanoid'],
  [/^monstrosität/i, 'monstrosity'],
  [/^schlick/i, 'ooze'],
  [/^pflanze/i, 'plant'],
  [/^untote/i, 'undead'],
];

/** Beginnt der Text wie eine Typzeile (mit einer Größe)? */
export function startsWithSize(text: string): boolean {
  return sizeOf(text.split(/\s/)[0] ?? '') !== null;
}

/** null, wenn Größe, Typ oder Gesinnung fehlen */
export function parseTypeLine(text: string): MonsterTypeLine | null {
  const comma = lastCommaOutsideParentheses(text);
  const description = text.slice(0, Math.max(comma, 0));
  const words = description
    .replace(/\([^)]*\)/g, ' ')
    .trim()
    .split(/\s+/);
  const swarm = words.findIndex((word) => /^schwarm$/i.test(word));
  const sizes = (swarm === -1 ? words : words.slice(0, swarm)).flatMap((word) => sizeOf(word) ?? []);
  const type = words.map(typeOf).find((candidate) => candidate !== null) ?? null;
  if (comma === -1 || sizes.length === 0 || type === null) {
    return null;
  }
  return {
    typeText: description.trim(),
    sizes,
    type,
    tags: tagsOf(description),
    swarmOf:
      swarm === -1
        ? null
        : (words
            .slice(swarm + 1)
            .map(sizeOf)
            .find((size) => size !== null) ?? null),
    alignment: text.slice(comma + 1).trim(),
  };
}

/** Deutsche Größe am Wortanfang: „Kleiner“ → small */
export function sizeOf(word: string): CreatureSize | null {
  const lower = word.toLowerCase();
  return SIZE_STEMS.find(([stem]) => lower.startsWith(stem))?.[1] ?? null;
}

/** Deutscher Kreaturentyp: „Humanoide“ → humanoid */
export function typeOf(word: string): CreatureType | null {
  return TYPE_WORDS.find(([pattern]) => pattern.test(word))?.[1] ?? null;
}

function tagsOf(description: string): string[] {
  const inside = /\(([^)]*)\)/.exec(description)?.[1];
  return inside === undefined ? [] : inside.split(',').map((tag) => tag.trim());
}

function lastCommaOutsideParentheses(text: string): number {
  let depth = 0;
  let last = -1;
  [...text].forEach((character, index) => {
    depth += character === '(' ? 1 : character === ')' ? -1 : 0;
    if (character === ',' && depth === 0) {
      last = index;
    }
  });
  return last;
}
