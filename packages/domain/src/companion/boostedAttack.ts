import type { MonsterDamage, MonsterTrait } from '../compendium/monster';

/** Mehr Angriffsbonus und Schaden, in den Werten und im Text; Merkmale ohne Angriff bleiben, wie sie sind. */
export function boostedAttack(
  trait: MonsterTrait,
  bonus: { readonly attack: number; readonly damage: number },
): MonsterTrait {
  const { attack } = trait;
  if (attack === null) {
    return trait;
  }
  const [first, ...others] = attack.damage;
  const damage = first === undefined ? null : boostedDamage(first, bonus.damage);
  const hit = `${signedNumber(attack.attackBonus)} auf Treffer`;
  const boostedHit = `${signedNumber(attack.attackBonus + bonus.attack)} auf Treffer`;
  return {
    ...trait,
    description:
      first === undefined || damage === null
        ? trait.description.replace(hit, boostedHit)
        : trait.description.replace(hit, boostedHit).replace(damageText(first), damageText(damage)),
    attack: {
      ...attack,
      attackBonus: attack.attackBonus + bonus.attack,
      damage: damage === null ? attack.damage : [damage, ...others],
    },
  };
}

function boostedDamage(damage: MonsterDamage, bonus: number): MonsterDamage {
  return {
    ...damage,
    average: damage.average + bonus,
    dice: damage.dice === null ? null : diceWithBonus(damage.dice, bonus),
  };
}

function damageText(damage: MonsterDamage): string {
  return damage.dice === null ? `Treffer: ${damage.average} ` : `${damage.average} (${damage.dice})`;
}

/** „2W4+2“ + 3 → „2W4+5“ */
function diceWithBonus(dice: string, bonus: number): string {
  const [, base = dice, modifier = '0'] = /^(.*?)([+-]\d+)?$/.exec(dice) ?? [];
  const total = Number(modifier) + bonus;
  return total === 0 ? base : `${base}${signedNumber(total)}`;
}

function signedNumber(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}
