import type { DamageType, MonsterAttack, MonsterDamage } from '@dnd/domain';
import { signedNumber } from './statBlockHeader';

/**
 * 2014: „Nahkampfwaffenangriff: +4 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 7 (2W4+2) Stichschaden.“
 * 2024: „Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden.“
 */
const ATTACK =
  /^(Nahkampf|Fernkampf|Nah- oder Fernkampf)(?:waffenangriff|-Zauberangriff|angriffswurf):\s*([+−-]\d+)(?: auf Treffer)?(?: \([^)]*\))?,\s*Reichweite (\d+(?:,\d+)?(?:\/\d+)? m(?: oder Reichweite \d+(?:,\d+)?(?:\/\d+)? m)?)/;

const HIT = /Treffer:\s*(.*?)(?:\.\s|\.$|$)/;

const DAMAGE =
  /(\d+)(?: \((\d+W\d+(?:\s?[+−-]\s?\d+)?)\))? (?:(Stich|Wucht|Hieb|Feuer|Gift|Säure|Kälte|Blitz|Energie|Schall)schaden|(nekrotisch|psychisch|gleißend)(?:en|er|e)? Schaden)/g;

const DAMAGE_WORDS: Readonly<Record<string, DamageType>> = {
  Stich: 'piercing',
  Wucht: 'bludgeoning',
  Hieb: 'slashing',
  Feuer: 'fire',
  Gift: 'poison',
  Säure: 'acid',
  Kälte: 'cold',
  Blitz: 'lightning',
  Energie: 'force',
  Schall: 'thunder',
  nekrotisch: 'necrotic',
  psychisch: 'psychic',
  gleißend: 'radiant',
};

const KINDS: Readonly<Record<string, MonsterAttack['kind']>> = {
  Nahkampf: 'melee',
  Fernkampf: 'ranged',
  'Nah- oder Fernkampf': 'meleeOrRanged',
};

/** Der Angriff am Anfang einer Aktion; null, wenn die Aktion kein Angriff mit Angriffswurf ist */
export function parseMonsterAttack(text: string): MonsterAttack | null {
  const match = ATTACK.exec(text);
  if (match === null) {
    return null;
  }
  return {
    kind: KINDS[match[1] ?? ''] ?? 'melee',
    attackBonus: signedNumber(match[2] ?? ''),
    reach: match[3] ?? '',
    damage: damageOnHit(text.slice(match[0].length)),
  };
}

/** Bei Alternativen („… oder 6 (1W8+2) Stichschaden bei zweihändiger Führung“) zählt die erste. */
function damageOnHit(text: string): MonsterDamage[] {
  const [firstAlternative = ''] = (HIT.exec(text)?.[1] ?? '').split(' oder ');
  return [...firstAlternative.matchAll(DAMAGE)].map(([, average, dice, typeWord, adjective]) => ({
    average: Number(average),
    dice: dice === undefined ? null : dice.replace(/\s+/g, '').replace('−', '-'),
    type: DAMAGE_WORDS[typeWord ?? adjective ?? ''] ?? 'bludgeoning',
  }));
}
