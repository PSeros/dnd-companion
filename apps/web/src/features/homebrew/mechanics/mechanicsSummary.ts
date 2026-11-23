import type {
  ActionDuration,
  ActionTargets,
  EntryAction,
  EntryGrants,
  FeatureUses,
  GrantedSpell,
  ResourceCost,
} from '@dnd/domain';
import { effectText } from '../../items/editor/effectLabels';
import { durationAmountOf } from '../../shared/durations';
import { ANY_CREATURE, type MechanicsDraft, type MechanicsOwner, type PassiveDraft } from './mechanicsDraft';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface SummarySection {
  readonly title: string;
  readonly lines: readonly string[];
}

/** Die Vorschau neben dem Baukasten: was am Bogen und beim Wirken passiert, in kurzen Zeilen */
export function mechanicsSummary(
  draft: MechanicsDraft,
  context: { readonly owner: MechanicsOwner; readonly poolName: (id: string) => string },
  t: Translate,
): SummarySection[] {
  const actionTitle = t(`homebrew.mechanics.summary.${context.owner === 'spell' ? 'onCast' : 'onTrigger'}`);
  return [
    ...draft.passives.map((passive) => ({
      title: t('homebrew.mechanics.summary.always'),
      lines: passiveLines(passive, t),
    })),
    ...(draft.uses === null ? [] : [{ title: t('homebrew.mechanics.summary.uses'), lines: [usesText(draft.uses, t)] }]),
    ...(draft.cost === null
      ? []
      : [{ title: t('homebrew.mechanics.summary.cost'), lines: [costText(draft.cost, context.poolName, t)] }]),
    ...draft.actions.map((action) => ({ title: actionTitle, lines: actionLines(action, t) })),
    ...draft.toggles.map((toggle) => ({
      title: t('homebrew.mechanics.summary.toggle'),
      lines: [
        ...toggle.changes.map((change) => effectText(change, t)),
        ...(toggle.rounds === undefined
          ? []
          : [t('homebrew.mechanics.summary.toggleFor', { span: spanText(toggle.rounds, t) })]),
      ],
    })),
    ...grantSections(draft.grants, t),
  ].filter((section) => section.lines.length > 0);
}

function passiveLines(passive: PassiveDraft, t: Translate): string[] {
  return [
    ...passive.changes.map((change) => effectText(change, t)),
    ...(passive.when === null ? [] : [t(`homebrew.mechanics.when.${passive.when}`)]),
    ...(passive.per === null ? [] : [t(`homebrew.mechanics.per.${passive.per}`)]),
  ];
}

/** „Einmal bis zur langen Rast“, „Übungsbonus-mal bis zur kurzen Rast“ */
function usesText(uses: FeatureUses, t: Translate): string {
  const { count } = uses;
  const until = t(`homebrew.mechanics.rechargeUntil.${uses.recharge}`);
  const values: Record<string, string | number> =
    count.kind === 'fixed'
      ? { count: count.count, until }
      : count.kind === 'abilityModifier'
        ? { ability: t(`attributes.${count.ability}`), until }
        : { until };
  return t(`homebrew.mechanics.summary.usesCount.${count.kind}`, values);
}

function costText(cost: ResourceCost, poolName: (id: string) => string, t: Translate): string {
  return cost.amount === 'entered'
    ? t('homebrew.mechanics.summary.costEntered', { pool: poolName(cost.pool) })
    : t('homebrew.mechanics.summary.costText', { amount: cost.amount, pool: poolName(cost.pool) });
}

export function actionLines(action: EntryAction, t: Translate): string[] {
  switch (action.kind) {
    case 'effect':
      return effectLines(action, t);
    case 'heal':
      return [targetsText(action.targets, t), amountText('heal', action.amount, t)];
    case 'temporaryHitPoints':
      return [
        targetsText(action.targets, t),
        amountText('temporaryHitPoints', action.amount === 'entered' ? 'entered' : (action.amount.base ?? 0), t),
      ];
    case 'removeConditions':
      return [targetsText(action.targets, t), conditionsText(action, t)];
    case 'summon':
      return [t('homebrew.mechanics.summary.summon', { count: action.count, creatures: action.creatures.join(', ') })];
  }
}

function effectLines(action: Extract<EntryAction, { kind: 'effect' }>, t: Translate): string[] {
  return [
    targetsText(action.targets, t),
    durationText(action.duration, t),
    ...action.changes.map((change) => effectText(change, t)),
    ...(action.condition === undefined ? [] : [t(`characters.sheet.conditionNames.${action.condition}`)]),
    ...(action.variants ?? []).map((variant) => t('homebrew.mechanics.summary.variant', { name: variant.name })),
    ...(action.higherSlots ?? []).map((slot) => t('homebrew.mechanics.summary.fromSlot', { slot: slot.minSlot })),
  ];
}

function amountText(kind: 'heal' | 'temporaryHitPoints', amount: 'entered' | number, t: Translate): string {
  return amount === 'entered'
    ? t(`homebrew.mechanics.summary.${kind}Entered`)
    : t(`homebrew.mechanics.summary.${kind}Fixed`, { amount });
}

function conditionsText(action: Extract<EntryAction, { kind: 'removeConditions' }>, t: Translate): string {
  const names = action.conditions.map((condition) => t(`characters.sheet.conditionNames.${condition}`));
  return t(`homebrew.mechanics.summary.cure.${action.pick}`, { conditions: names.join(', ') });
}

export function targetsText(targets: ActionTargets, t: Translate): string {
  if (targets.self === true) {
    return t('homebrew.mechanics.summary.self');
  }
  const base =
    targets.allies >= ANY_CREATURE
      ? t('homebrew.mechanics.summary.anyCreature')
      : t('homebrew.mechanics.summary.allies', { count: targets.allies });
  return targets.perSlotAbove === 0
    ? base
    : t('homebrew.mechanics.summary.perSlot', { text: base, count: targets.perSlotAbove });
}

export function durationText(duration: ActionDuration, t: Translate): string {
  const span =
    duration.rounds !== null
      ? spanText(duration.rounds, t)
      : t(`homebrew.mechanics.summary.${duration.endsOnRest === undefined ? 'untilEnded' : 'untilLongRest'}`);
  return duration.concentration ? t('homebrew.mechanics.summary.concentration', { span }) : span;
}

/** „1 Stunde“, „10 Minuten“, „15 Runden“ */
export function spanText(rounds: number, t: Translate): string {
  const { amount, unit } = durationAmountOf(rounds);
  return t(`homebrew.mechanics.summary.${unit}`, { [unit]: amount });
}

function grantSections(grants: EntryGrants, t: Translate): SummarySection[] {
  const lines = [
    ...grants.savingThrows.map((ability) =>
      t('homebrew.mechanics.summary.savingThrow', { ability: t(`attributes.${ability}`) }),
    ),
    ...(grants.skills ?? []).map((skill) => t('homebrew.mechanics.summary.skill', { skill: t(`skills.${skill}`) })),
    ...grants.spells.map((spell) => grantedSpellText(spell, t)),
  ];
  return [{ title: t('homebrew.mechanics.summary.grants'), lines }];
}

function grantedSpellText(spell: GrantedSpell, t: Translate): string {
  if (spell.uses === 'atWill') {
    return t('homebrew.mechanics.summary.spellAtWill', { name: spell.name });
  }
  if (typeof spell.uses === 'object') {
    return t('homebrew.mechanics.summary.spellFromResource', { name: spell.name });
  }
  const count: FeatureUses['count'] =
    spell.uses === 'proficiencyBonus' ? { kind: 'proficiencyBonus' } : { kind: 'fixed', count: spell.uses };
  return t('homebrew.mechanics.summary.spellUses', {
    name: spell.name,
    uses: usesText({ count, recharge: spell.recharge }, t),
  });
}
