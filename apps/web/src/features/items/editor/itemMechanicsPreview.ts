import type { Item, ItemAction, ItemCharges, ItemGrants, ItemPower, ItemPowerCost } from '@dnd/domain';
import { chargeRuleTexts } from '../../characters/inventory/itemPowersPresenter';
import { isEntryAction } from '../../homebrew/mechanics/mechanicsDraft';
import { actionLines, type SummarySection, targetsText } from '../../homebrew/mechanics/mechanicsSummary';
import { effectText } from './effectLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Was die Vorschau des Editors über die passiven Werte hinaus zeigt: Ladungen, Eigenschaften, Schalter, Gewährtes, Sorten */
export function itemMechanicsPreview(item: Pick<Item, 'charges' | 'mechanics'>, t: Translate): SummarySection[] {
  const { mechanics } = item;
  return [
    ...(item.charges === null
      ? []
      : [{ title: t('itemEditor.mechanics.blocks.charges'), lines: chargeLines(item.charges, t) }]),
    ...mechanics.powers.map((power) => powerSection(power, t)),
    ...mechanics.toggles.map((toggle) => ({
      title: t('itemEditor.mechanics.blocks.toggle'),
      lines: toggle.changes.map((change) => effectText(change, t)),
    })),
    { title: t('itemEditor.mechanics.blocks.grants'), lines: grantLines(mechanics.grants, t) },
    { title: t('itemEditor.mechanics.blocks.variants'), lines: mechanics.variants.map(({ name }) => name) },
  ].filter((section) => section.lines.length > 0);
}

function chargeLines(charges: ItemCharges, t: Translate): string[] {
  const { start } = charges;
  return [
    t('characters.spells.chargeCost', { count: charges.maximum }),
    ...(start === 'full' ? [] : [startText(start, t)]),
    ...chargeRuleTexts(charges, t),
    ...(charges.gainEntered === true ? [t('itemEditor.mechanics.gainEntered')] : []),
  ];
}

function startText(start: Exclude<ItemCharges['start'], 'full'>, t: Translate): string {
  return start === 'empty'
    ? t('itemEditor.mechanics.startText.empty')
    : t('itemEditor.mechanics.startText.rolled', { dice: start.dice });
}

function powerSection(power: ItemPower, t: Translate): SummarySection {
  return {
    title: t('itemEditor.mechanics.blocks.power', { name: power.name }),
    lines: [
      ...costLines(power.cost, t),
      ...(power.uses === undefined
        ? []
        : [
            t('itemEditor.mechanics.usesText', {
              count: power.uses.count,
              until: t(`homebrew.mechanics.rechargeUntil.${power.uses.recharge}`),
            }),
          ]),
      ...effectLines(power, t),
    ],
  };
}

function costLines(cost: ItemPowerCost, t: Translate): string[] {
  switch (cost.kind) {
    case 'free':
      return [];
    case 'consume':
      return [t('itemEditor.mechanics.costText.consume')];
    case 'allCharges':
      return [t('characters.inventory.cost.all')];
    case 'chosenCharges':
      return [t('characters.inventory.cost.chosen', { min: cost.min, max: cost.max })];
    case 'charges':
      return [
        t('characters.spells.chargeCost', { count: cost.amount }),
        ...(cost.perLevelAbove === undefined
          ? []
          : [t('itemEditor.mechanics.costText.perLevel', { per: cost.perLevelAbove, maxLevel: cost.maxLevel ?? 9 })]),
      ];
  }
}

function effectLines(power: ItemPower, t: Translate): string[] {
  const { effect } = power;
  switch (effect.kind) {
    case 'spell':
      return [
        effect.spell,
        ...(effect.level === undefined ? [] : [t('characters.spells.grade', { level: effect.level })]),
        ...(effect.saveDc === undefined ? [] : [`${t('characters.spells.saveDc')} ${effect.saveDc}`]),
        ...(effect.attackBonus === undefined ? [] : [`${t('characters.spells.attack')} ${signed(effect.attackBonus)}`]),
      ];
    case 'actions':
      return effect.actions.flatMap((action) => itemActionLines(action, t));
    case 'adjustment':
      return [t('itemEditor.mechanics.adjustmentText', { change: effectText(effect.change, t) })];
  }
}

/** Heilung und temporäre TP in Höhe der verbrauchten Ladungen gibt es nur an Gegenständen. */
function itemActionLines(action: ItemAction, t: Translate): string[] {
  if (isEntryAction(action)) {
    return actionLines(action, t);
  }
  return [targetsText(action.targets, t), t(`homebrew.mechanics.summary.${action.kind}Spent`)];
}

function grantLines(grants: ItemGrants, t: Translate): string[] {
  return [
    ...grants.savingThrows.map((ability) =>
      t('homebrew.mechanics.summary.savingThrow', { ability: t(`attributes.${ability}`) }),
    ),
    ...grants.skills.map((skill) => t('homebrew.mechanics.summary.skill', { skill: t(`skills.${skill}`) })),
    ...grants.weapons,
  ];
}

function signed(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : `+${value}`;
}
