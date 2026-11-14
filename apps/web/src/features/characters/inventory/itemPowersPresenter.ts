import type { ItemSpellView, MonsterSummary } from '@dnd/application';
import {
  baseLevelOf,
  chargesLeft,
  type DerivedSheet,
  type Effect,
  type InventoryEntry,
  type Item,
  type ItemCharges,
  type ItemPower,
  isInEffect,
  itemToggleEffectId,
  NO_ENTRY_MECHANICS,
  powerLevels,
  powerUsesLeft,
  type Spell,
  withSpentCharges,
} from '@dnd/domain';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { effectText } from '../../items/editor/effectLabels';
import type { CastOption, ItemCastTarget } from '../spells/castOptions';
import { type CastDialogModel, castDialogOf, type CastEntryModel } from '../spells/spellsPresenter';
import { signed } from '../wizard/wizardLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface ItemUsesModel {
  readonly remaining: number;
  readonly maximum: number;
  /** „Morgengrauen“ */
  readonly recharge: string;
}

/** Eine Eigenschaft zum Benutzen: Zauber aus Ladungen, Trinken, Studieren … */
export interface ItemPowerModel {
  readonly name: string;
  /** Zauber verlinken ins Kompendium. */
  readonly spellHref: string | null;
  /** Links in der Zeile: der Zauber, was die Eigenschaft tut, oder ihr Name */
  readonly label: string;
  /** „1 Ladung je Grad, bis Grad 4“, „3. Grad“, „SG 15“ */
  readonly details: readonly string[];
  /** Ein eigener Vorrat ohne Ladungen (einmal je Morgengrauen) */
  readonly uses: ItemUsesModel | null;
  /** „Wirken“, „Trinken“, „Benutzen“ */
  readonly trigger: string;
  readonly entry: CastEntryModel;
  /** null: Ein Klick benutzt die Eigenschaft gleich. */
  readonly dialog: CastDialogModel | null;
  /** Warum sie gerade nicht geht; null, wenn sie geht */
  readonly blocked: string | null;
}

export interface ItemToggleModel {
  readonly index: number;
  readonly text: string;
  readonly on: boolean;
  /** Einschalten geht nur, solange der Gegenstand wirkt; ausschalten immer. */
  readonly blocked: boolean;
}

export interface ItemChargesModel {
  readonly remaining: number;
  readonly maximum: number;
  /** „1W6+4 · Morgengrauen“, „Reaktion bei Schaden · Hälfte“; null ohne Aufladen */
  readonly recharge: string | null;
  /** Aufladen um einen eingetippten Betrag (Zepter der Absorption) */
  readonly gainEntered: boolean;
}

/** Was Eigenschaften und Schalter vom Charakter wissen müssen */
export interface ItemUseContext {
  /** null, solange keine Klasse gewählt ist: Dann gibt es keine Dialoge mit Zielen. */
  readonly sheet: Pick<DerivedSheet, 'level' | 'abilities'> | null;
  readonly itemSpells: readonly ItemSpellView[];
  /** Die Wesen, die Eigenschaften der Gegenstände rufen (Horn von Walhalla) */
  readonly itemCreatures: readonly MonsterSummary[];
  readonly effects: readonly Pick<Effect, 'id'>[];
  /** In Tiergestalt wird nicht gezaubert. */
  readonly castingBlocked: boolean;
  readonly t: Translate;
}

interface PowerOfItem extends ItemUseContext {
  readonly entry: InventoryEntry;
  readonly item: Item;
  /** Mit Sorte: „Trank des Widerstands (Feuer)“ */
  readonly itemName: string;
}

export function itemPowersOf(
  view: { readonly entry: InventoryEntry; readonly item: Item; readonly name: string },
  context: ItemUseContext,
): ItemPowerModel[] {
  const { entry, item, name } = view;
  return item.mechanics.powers.map((power) => itemPowerOf(power, { ...context, entry, item, itemName: name }));
}

export function itemTogglesOf(
  view: { readonly entry: InventoryEntry; readonly item: Item },
  context: Pick<ItemUseContext, 'effects' | 't'>,
): ItemToggleModel[] {
  const { entry, item } = view;
  return item.mechanics.toggles.map((toggle, index) => {
    const on = context.effects.some(({ id }) => id === itemToggleEffectId(entry, index));
    return {
      index,
      text: toggle.changes.map((change) => effectText(change, context.t)).join(', '),
      on,
      blocked: !on && !isInEffect(entry, item),
    };
  });
}

export function itemChargesOf(entry: InventoryEntry, item: Item, t: Translate): ItemChargesModel | null {
  const { charges } = item;
  if (charges === null) {
    return null;
  }
  const recharge = chargeRuleTexts(charges, t);
  return {
    remaining: chargesLeft(entry, item),
    maximum: charges.maximum,
    recharge: recharge.length === 0 ? null : recharge.join(' · '),
    gainEntered: charges.gainEntered === true,
  };
}

/** „1W6+4 · Morgengrauen“, „Reaktion bei Schaden · Hälfte“ */
export function chargeRuleTexts(charges: ItemCharges, t: Translate): string[] {
  return [...rechargeTexts(charges, t), ...gainTexts(charges, t)];
}

function rechargeTexts({ recharge }: ItemCharges, t: Translate): string[] {
  if (recharge === null) {
    return [];
  }
  const { amount } = recharge;
  const regained =
    amount === 'all'
      ? t('characters.inventory.rechargeAll')
      : typeof amount === 'number'
        ? signed(amount)
        : amount.dice;
  return [regained, t(`homebrew.mechanics.recharge.${recharge.on}`)];
}

function gainTexts({ gainOnDamage }: ItemCharges, t: Translate): string[] {
  return gainOnDamage === undefined
    ? []
    : [t('characters.inventory.gainOnDamage', { share: shareText(gainOnDamage.divisor, t) })];
}

/** „Hälfte“, „ein Drittel“ … */
export function shareText(divisor: number, t: Translate): string {
  return t('characters.inventory.share', { divisor });
}

function itemPowerOf(power: ItemPower, context: PowerOfItem): ItemPowerModel {
  const { entry, item, t } = context;
  const spell = spellOf(power, context.itemSpells);
  const baseLevel = baseLevelOf(power, () => spell?.spell?.level ?? null);
  const remaining = chargesLeft(entry, item);
  const { options, chooseCharges } = optionsOf(power, { baseLevel, remaining, t });
  const target: ItemCastTarget = { kind: 'item', entryId: entry.id, power: power.name, chooseCharges };
  const dialog = dialogOf(power, { ...context, spell, remaining, baseLevel, options });
  return {
    name: power.name,
    spellHref: spell?.spell == null ? null : spellHrefOf(spell.spell),
    label: labelOf(power, { dialog, t }),
    details: [...costTexts(power, { baseLevel, t }), ...spellTexts(power, t)],
    uses: usesOf(entry, power, t),
    trigger: triggerOf(power, t),
    entry: {
      target,
      name: power.effect.kind === 'spell' ? power.name : context.itemName,
      level: baseLevel,
      concentration: spell?.spell?.concentration ?? false,
      options,
      needsOption: options.length > 0,
      ...(item.charges === null ? {} : { chargesLeft: remaining }),
    },
    dialog,
    blocked: blockedOf(power, { ...context, remaining }),
  };
}

function spellHrefOf(spell: Pick<Spell, 'slug' | 'edition'>): string {
  return compendiumHref({ kind: 'spell', slug: spell.slug, edition: spell.edition });
}

function spellOf(power: ItemPower, spells: readonly ItemSpellView[]): ItemSpellView | null {
  const { effect } = power;
  return effect.kind === 'spell' ? (spells.find(({ name }) => name === effect.spell) ?? null) : null;
}

/** Zauber: Grade mit ihren Ladungen; wählbare Ladungszahl: je Zahl eine Option; sonst ohne Wahl */
function optionsOf(
  power: ItemPower,
  context: { readonly baseLevel: number; readonly remaining: number; readonly t: Translate },
): { readonly options: CastOption[]; readonly chooseCharges: boolean } {
  const { cost } = power;
  const { remaining, t } = context;
  const option = (label: string, slotLevel: number | null, charges: number): CastOption => ({
    poolId: null,
    label,
    remaining: null,
    slotLevel,
    charges: { cost: charges, enough: charges <= remaining },
  });
  if (cost.kind === 'chosenCharges') {
    const counts = Array.from({ length: cost.max - cost.min + 1 }, (_, index) => cost.min + index);
    return {
      options: counts.map((count) => option(t('characters.spells.chargeCost', { count }), null, count)),
      chooseCharges: true,
    };
  }
  if (cost.kind === 'charges' && power.effect.kind === 'spell') {
    return {
      options: powerLevels(power, context.baseLevel).map(({ level, charges }) =>
        option(t('characters.spells.grade', { level }), level, charges),
      ),
      chooseCharges: false,
    };
  }
  return { options: [], chooseCharges: false };
}

/**
 * Der Dialog des Zaubers bzw. der Aktionen; ohne Ziele, aber mit mehreren Graden oder Ladungszahlen einer nur für die
 * Wahl.
 */
function dialogOf(
  power: ItemPower,
  context: PowerOfItem & {
    readonly spell: ItemSpellView | null;
    readonly remaining: number;
    readonly baseLevel: number;
    readonly options: readonly CastOption[];
  },
): CastDialogModel | null {
  const { sheet, t } = context;
  const effectDialog = sheet === null ? null : effectDialogOf(power, { ...context, sheet });
  if (effectDialog !== null || context.options.length <= 1) {
    return effectDialog;
  }
  return {
    summary: costTexts(power, { baseLevel: context.baseLevel, t }).join(' · '),
    targets: null,
    healing: null,
    enteredTemporaryHitPoints: false,
    summon: null,
    variants: [],
    conditionChoices: [],
  };
}

function effectDialogOf(
  power: ItemPower,
  context: PowerOfItem & {
    readonly sheet: Pick<DerivedSheet, 'level' | 'abilities'>;
    readonly spell: ItemSpellView | null;
    readonly remaining: number;
  },
): CastDialogModel | null {
  const { effect } = power;
  const { sheet, t } = context;
  if (effect.kind === 'spell') {
    const spell = context.spell?.spell ?? null;
    return spell === null ? null : castDialogOf(spell, { summons: context.spell?.summons ?? [], sheet, t });
  }
  if (effect.kind !== 'actions') {
    return null;
  }
  const actions = withSpentCharges(effect.actions, spentPreview(power, context.remaining));
  const creatures = actions.flatMap((action) => (action.kind === 'summon' ? action.creatures : []));
  const summons = context.itemCreatures.filter(({ name }) => creatures.includes(name));
  return castDialogOf({ mechanics: { ...NO_ENTRY_MECHANICS, actions }, duration: '' }, { summons, sheet, t });
}

/** Die Ladungen, die ein Benutzen verbraucht, für Beträge wie die temporären TP des Seelenamuletts */
function spentPreview(power: ItemPower, remaining: number): number {
  const { cost } = power;
  switch (cost.kind) {
    case 'allCharges':
      return remaining;
    case 'chosenCharges':
      return cost.min;
    case 'charges':
      return cost.amount;
    default:
      return 0;
  }
}

function labelOf(power: ItemPower, context: { readonly dialog: CastDialogModel | null; readonly t: Translate }) {
  const { effect } = power;
  if (effect.kind === 'adjustment') {
    return effectText(effect.change, context.t);
  }
  if (effect.kind === 'actions' && effect.actions.length > 0 && context.dialog !== null) {
    return context.dialog.summary;
  }
  return power.name;
}

/** Zauber werden gewirkt; Aktionen tragen den Namen der Eigenschaft als Knopf („Trinken“). */
function triggerOf(power: ItemPower, t: Translate): string {
  const { effect } = power;
  if (effect.kind === 'spell') {
    return t('characters.spells.cast');
  }
  return effect.kind === 'actions' && effect.actions.length === 0 ? t('characters.inventory.use') : power.name;
}

function costTexts(power: ItemPower, context: { readonly baseLevel: number; readonly t: Translate }): string[] {
  const { cost } = power;
  const { t } = context;
  switch (cost.kind) {
    case 'charges':
      return [chargesText(cost, context)];
    case 'chosenCharges':
      return [t('characters.inventory.cost.chosen', { min: cost.min, max: cost.max })];
    case 'allCharges':
      return [t('characters.inventory.cost.all')];
    default:
      return [];
  }
}

function chargesText(
  cost: Extract<ItemPower['cost'], { readonly kind: 'charges' }>,
  context: { readonly baseLevel: number; readonly t: Translate },
): string {
  const { t, baseLevel } = context;
  const { amount, perLevelAbove, maxLevel } = cost;
  if (perLevelAbove === undefined || maxLevel === undefined) {
    return t('characters.spells.chargeCost', { count: amount });
  }
  return perLevelAbove === 1 && amount === baseLevel
    ? t('characters.inventory.cost.perLevel', { maxLevel })
    : t('characters.inventory.cost.perLevelFrom', { count: amount, level: baseLevel, per: perLevelAbove, maxLevel });
}

/** Grad, SG und Angriff nennt nur, wer sie fest vorgibt (Zauberschriftrolle). */
function spellTexts(power: ItemPower, t: Translate): string[] {
  const { effect } = power;
  if (effect.kind !== 'spell') {
    return [];
  }
  return [
    ...(effect.level === undefined ? [] : [t('characters.spells.grade', { level: effect.level })]),
    ...(effect.saveDc === undefined ? [] : [`${t('characters.spells.saveDc')} ${effect.saveDc}`]),
    ...(effect.attackBonus === undefined ? [] : [`${t('characters.spells.attack')} ${signed(effect.attackBonus)}`]),
  ];
}

function usesOf(entry: InventoryEntry, power: ItemPower, t: Translate): ItemUsesModel | null {
  const remaining = powerUsesLeft(entry, power);
  return power.uses === undefined || remaining === null
    ? null
    : {
        remaining,
        maximum: power.uses.count,
        recharge: t(`homebrew.mechanics.recharge.${power.uses.recharge}`),
      };
}

function blockedOf(power: ItemPower, context: PowerOfItem & { readonly remaining: number }): string | null {
  const { entry, item, t } = context;
  if (item.attunement && !entry.attuned) {
    return t('characters.inventory.blocked.attune');
  }
  if (power.effect.kind === 'spell' && context.castingBlocked) {
    return t('characters.inventory.blocked.wildShape');
  }
  if (powerUsesLeft(entry, power) === 0 || (power.cost.kind === 'consume' && entry.quantity < 1)) {
    return t('characters.inventory.blocked.usedUp');
  }
  return minimumCost(power) > context.remaining ? t('characters.inventory.blocked.charges') : null;
}

function minimumCost(power: ItemPower): number {
  const { cost } = power;
  switch (cost.kind) {
    case 'charges':
      return cost.amount;
    case 'chosenCharges':
      return cost.min;
    case 'allCharges':
      return 1;
    default:
      return 0;
  }
}
