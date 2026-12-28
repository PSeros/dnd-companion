import type { MonsterAttack } from '@dnd/domain';
import { signed } from '../../characters/wizard/wizardLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

const HEAD = /^(?:Nahkampf|Fernkampf|Nah- oder Fernkampf)[^:]*:[^.]*\.\s*(?:Treffer:\s*)?/;
const AMOUNT = String.raw`\d+(?:\s*\([^)]*\))?\s+(?:[a-zäöüß]+schaden|[a-zäöüß]+\s+schaden)`;
const DAMAGE = new RegExp(String.raw`^${AMOUNT}(?:\s+(?:plus|und)\s+${AMOUNT})*[.,]?\s*`, 'i');

/** „Nahkampfangriff: +7 auf Treffer, Reichweite 1,5 m. Treffer: 14 (2W8+5) Hiebschaden. …“ */
export function attackDescription(attack: MonsterAttack, effect: string, t: Translate): string {
  const damage = attack.damage.map(({ average, dice, type }) =>
    [String(average), ...(dice === null ? [] : [`(${dice})`]), t(`creatureEditor.damageNames.${type}`)].join(' '),
  );
  const head = t('creatureEditor.attackText', {
    kind: t(`creatureEditor.attackKinds.${attack.kind}`),
    bonus: signed(attack.attackBonus).replace('−', '-'),
    reach: attack.reach,
  });
  const hit = damage.length === 0 ? [] : [`${t('creatureEditor.hitText', { damage: damage.join(' plus ') })}`];
  return [head, ...hit, ...(effect.trim() === '' ? [] : [effect.trim()])].join(' ');
}

/** Nur was über Angriffswurf und Schaden hinausgeht; die Werte stehen im Editor in eigenen Feldern. */
export function attackEffect(description: string): string {
  return HEAD.test(description) ? description.replace(HEAD, '').replace(DAMAGE, '').trim() : description;
}
