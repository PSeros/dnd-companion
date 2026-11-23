import {
  type CharacterFeature,
  type CharacterFeatureGroup,
  CHARACTER_FEATURE_GROUPS,
  type CharacterState,
  type DerivedSheet,
  type Effect,
  type RechargeTrigger,
} from '@dnd/domain';
import { firstParam, type SearchParamValues } from '../../compendium/urlParams';
import { remainingDurationOf } from '../../shared/durations';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Die Reiter des Bogens und wie sie in der URL heißen („?reiter=merkmale“) */
export const SHEET_TABS = {
  overview: 'uebersicht',
  features: 'merkmale',
  spells: 'zauber',
  wildShape: 'tiergestalt',
  companions: 'gefaehrten',
  inventory: 'inventar',
  profile: 'profil',
  notes: 'notizen',
  settings: 'einstellungen',
} as const;
export type SheetTab = keyof typeof SHEET_TABS;

export const SHEET_PARAM = {
  tab: 'reiter',
  group: 'gruppe',
  item: 'gegenstand',
  form: 'gestalt',
  companion: 'gefaehrte',
} as const;

export function sheetTabFromParams(params: SearchParamValues): SheetTab {
  const value = firstParam(params[SHEET_PARAM.tab]);
  const match = Object.entries(SHEET_TABS).find(([, slug]) => slug === value);
  return (match?.[0] as SheetTab | undefined) ?? 'overview';
}

/** Die geöffnete Gegenstandskarte im Inventar („?gegenstand=<Eintrag>“) */
export function inventoryEntryFromParams(params: SearchParamValues): string | null {
  return firstParam(params[SHEET_PARAM.item]) ?? null;
}

/** Die gewählte Gestalt im Reiter Tiergestalt („?gestalt=<Kennung>“) */
export function wildShapeFormFromParams(params: SearchParamValues): string | null {
  return firstParam(params[SHEET_PARAM.form]) ?? null;
}

/** Der gewählte Gefährte im Reiter Gefährten („?gefaehrte=<Kennung>“) */
export function companionFromParams(params: SearchParamValues): string | null {
  return firstParam(params[SHEET_PARAM.companion]) ?? null;
}

export function featureGroupFromParams(params: SearchParamValues): CharacterFeatureGroup | null {
  const value = firstParam(params[SHEET_PARAM.group]);
  return CHARACTER_FEATURE_GROUPS.find((group) => group === value) ?? null;
}

export interface PoolRow {
  readonly id: string;
  readonly label: string;
  readonly remaining: number;
  readonly maximum: number;
}

/** Zauber- und Paktplätze, aufsteigend nach Grad */
export function slotRows(sheet: DerivedSheet, t: Translate): PoolRow[] {
  return sheet.resources.flatMap(({ pool, remaining }) => {
    if (pool.kind === 'feature') {
      return [];
    }
    const grade = t('characters.sheet.slotLevel', { level: pool.slotLevel });
    const label = pool.kind === 'pactMagic' ? t('characters.sheet.pactSlots', { grade }) : grade;
    return [{ id: pool.id, label, remaining, maximum: pool.maximum }];
  });
}

export interface ResourceRow extends PoolRow {
  /** z. B. „nach einer langen Rast“ */
  readonly recharge: string;
  /** Zum Abhaken; null bei Trefferwürfeln, die erst mit den Rasten ausgegeben werden */
  readonly poolId: string | null;
}

/** Merkmal-Ressourcen (Kampfrausch, Arkane Erholung …) und die Trefferwürfel je Größe */
export function resourceRows(sheet: DerivedSheet, state: CharacterState, t: Translate): ResourceRow[] {
  const features = sheet.resources.flatMap(({ pool, remaining }) =>
    pool.kind === 'feature'
      ? [
          {
            id: pool.id,
            poolId: pool.id,
            label: pool.name,
            remaining,
            maximum: pool.maximum,
            recharge: rechargeText(pool.recharges, t),
          },
        ]
      : [],
  );
  const hitDice = sheet.hitDice.map(({ die, total }) => ({
    id: `hitDice:${die}`,
    poolId: null,
    label: t('characters.sheet.hitDice', { die }),
    remaining: total - (state.hitDiceSpent[die] ?? 0),
    maximum: total,
    recharge: t('characters.sheet.hitDiceRecharge'),
  }));
  return [...features, ...hitDice];
}

function rechargeText(recharges: readonly { readonly on: RechargeTrigger }[], t: Translate): string {
  const [first] = recharges;
  return first === undefined ? '' : t(`characters.sheet.recharge.${first.on}`);
}

export interface EffectRow {
  readonly id: string;
  readonly name: string;
  readonly duration: string;
  /** Hält jemand anderes ihn per Konzentration aufrecht, steht das dabei. */
  readonly concentration: boolean;
}

export function effectRows(effects: readonly Effect[], t: Translate): EffectRow[] {
  return effects.map((effect) => ({
    id: effect.id,
    name: effectName(effect, t),
    duration: durationText(effect, t),
    concentration: effect.concentrationOf !== undefined,
  }));
}

/** Gesetzte Zustände tragen als Namen nur ihre Kennung; ein Zauber mit Zustand behält seinen Namen. */
export function effectName({ name, condition, source }: Effect, t: Translate): string {
  return condition === undefined || source !== 'condition' ? name : t(`characters.sheet.conditionNames.${condition}`);
}

/** Hängt eine Wirkung an temporären TP, ist das ihre eigentliche Dauer. */
export function durationText(effect: Effect, t: Translate): string {
  const { duration } = effect;
  if (effect.endsWithTemporaryHitPoints === true && duration.kind === 'untilRemoved') {
    return t('characters.sheet.duration.whileTemporaryHitPoints');
  }
  switch (duration.kind) {
    case 'rounds':
      return remainingText(duration.remaining, t);
    case 'untilRest':
      return t(`characters.sheet.duration.${duration.rest}`);
    case 'untilRemoved':
      return t('characters.sheet.duration.untilRemoved');
  }
}

function remainingText(rounds: number, t: Translate): string {
  const remaining = remainingDurationOf(rounds);
  return remaining.unit === 'hours' && remaining.minutes > 0
    ? t('characters.sheet.duration.hoursMinutes', { count: remaining.count, minutes: remaining.minutes })
    : t(`characters.sheet.duration.${remaining.unit}`, { count: remaining.count });
}

/** Merkmale einer Gruppe; ohne Wahl alle, in der Reihenfolge Klasse → Unterklasse → Volk → Hintergrund → Talent */
export function featuresInGroup(
  features: readonly CharacterFeature[],
  group: CharacterFeatureGroup | null,
): CharacterFeature[] {
  return features.filter((feature) => group === null || feature.group === group);
}

/** Nur Gruppen, die der Charakter auch hat, bekommen einen Filter. */
export function featureGroupsOf(features: readonly CharacterFeature[]): CharacterFeatureGroup[] {
  return CHARACTER_FEATURE_GROUPS.filter((group) => features.some((feature) => feature.group === group));
}
