import { DAMAGE_TYPES, type DamageType, type MonsterAttack, type MonsterDamage } from '@dnd/domain';
import { germanMeters, metersFromFeet } from './feet';

/**
 * 2014: „Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 5 (1d6 + 2) slashing damage.“
 * 2024: „Melee Attack Roll: +4, reach 5 ft. Hit: 5 (1d6 + 2) Slashing damage.“
 * Chatbots lassen Doppelpunkt und „Hit:“ gern weg, deshalb sind beide optional.
 */
const ATTACK =
  /^(melee or ranged|melee|ranged)\s+(?:weapon\s+|spell\s+)?attack(?:\s+roll)?:?\s*([+-]\d+)(?:\s+to hit)?(?:\s*\([^)]*\))?,\s*(?:reach|range)\s+(\d+(?:\/\d+)?)\s*(?:ft\.?|feet)(?:,?\s+or\s+(?:reach|range)\s+(\d+(?:\/\d+)?)\s*(?:ft\.?|feet))?/i;

const HIT = /\bhit:\s*(.*?)(?:\.\s|\.$|$)/i;

const DAMAGE = new RegExp(
  `(\\d+)\\s*(?:\\((\\d+d\\d+(?:\\s*[+-]\\s*\\d+)?)\\))?\\s+(${DAMAGE_TYPES.join('|')})\\s+damage`,
  'gi',
);

const KINDS: Readonly<Record<string, MonsterAttack['kind']>> = {
  melee: 'melee',
  ranged: 'ranged',
  'melee or ranged': 'meleeOrRanged',
};

/** Der Angriff am Anfang einer englischen Aktion; null, wenn sie kein Angriff mit Angriffswurf ist */
export function parseEnglishMonsterAttack(text: string): MonsterAttack | null {
  const normalized = text.replace(/\s+/g, ' ').replaceAll('−', '-').trim();
  const match = ATTACK.exec(normalized);
  if (match === null) {
    return null;
  }
  return {
    kind: KINDS[(match[1] ?? '').toLowerCase()] ?? 'melee',
    attackBonus: Number(match[2]),
    reach: reachIn(match[3] ?? '', match[4]),
    damage: damageOnHit(normalized.slice(match[0].length)),
  };
}

/** Wie im deutschen Regelwerk: „1,5 m oder Reichweite 6/18 m“ */
function reachIn(first: string, second: string | undefined): string {
  const meters = (feet: string) =>
    `${feet
      .split('/')
      .map((part) => germanMeters(metersFromFeet(Number(part))))
      .join('/')} m`;
  return second === undefined ? meters(first) : `${meters(first)} oder Reichweite ${meters(second)}`;
}

/** Bei Alternativen („… or 6 (1d8 + 2) slashing damage if used with two hands“) zählt die erste. */
function damageOnHit(rest: string): MonsterDamage[] {
  const [firstAlternative = ''] = hitText(rest).split(/\s+or\s+/i);
  return [...firstAlternative.matchAll(DAMAGE)].map(([, average, dice, type]) => ({
    average: Number(average),
    dice: dice === undefined ? null : dice.replace(/\s+/g, '').replace(/d/i, 'W'),
    type: (type ?? '').toLowerCase() as DamageType,
  }));
}

/** Ohne „Hit:“ zählt der erste Satz, der Schaden nennt. */
function hitText(rest: string): string {
  const hit = HIT.exec(rest)?.[1];
  if (hit !== undefined) {
    return hit;
  }
  return rest.split(/\.\s+/).find((sentence) => /\bdamage\b/i.test(sentence)) ?? '';
}
