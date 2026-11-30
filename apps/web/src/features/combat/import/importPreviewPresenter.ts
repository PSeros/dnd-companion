import { challengeRatingText } from '@dnd/domain';
import { signed } from '../../characters/wizard/wizardLabels';
import { damageText } from '../../compendium/presenters/monsterLabels';
import type { CheckedEntry, ImportCheck } from './encounterFile';
import type { FileError } from './encounterFileSchema';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface PreviewAttack {
  readonly name: string;
  readonly bonus: string;
  readonly reach: string;
  readonly damage: readonly string[];
}

export type PreviewRow =
  | {
      readonly kind: 'foe';
      readonly key: string;
      readonly count: string;
      readonly name: string;
      readonly custom: boolean;
      readonly source: string;
      readonly hidden: boolean;
      readonly individualInitiative: boolean;
      readonly armorClass: number;
      readonly hitPoints: number;
      readonly challenge: string;
      readonly attacks: readonly PreviewAttack[];
    }
  | { readonly kind: 'problem'; readonly key: string; readonly name: string; readonly message: string };

export interface ImportPreview {
  readonly rows: readonly PreviewRow[];
  /** Ein Fehler im Format; dann gibt es keine Zeilen */
  readonly error: string | null;
  /** Angelegt wird nur, was vollständig erkannt wurde. */
  readonly canCreate: boolean;
}

const EMPTY: ImportPreview = { rows: [], error: null, canCreate: false };

export function importPreviewOf(check: ImportCheck | null, t: Translate): ImportPreview {
  if (check === null) {
    return EMPTY;
  }
  if (!check.ok) {
    return { ...EMPTY, error: fileErrorText(check.error, t) };
  }
  const rows = check.entries.map((entry, index) => rowOf(entry, { key: String(index), t }));
  return { rows, error: null, canCreate: rows.length > 0 && rows.every((row) => row.kind === 'foe') };
}

function rowOf(entry: CheckedEntry, context: { readonly key: string; readonly t: Translate }): PreviewRow {
  const { key, t } = context;
  switch (entry.kind) {
    case 'unknownMonster':
      return { kind: 'problem', key, name: entry.name, message: t('combat.import.unknownMonster') };
    case 'problem':
      return {
        kind: 'problem',
        key,
        name: entry.name,
        message: t(`combat.import.problems.${entry.problem.kind}`, { value: entry.problem.value }),
      };
    case 'foe':
      return foeRow(entry, context);
  }
}

function foeRow(
  entry: Extract<CheckedEntry, { kind: 'foe' }>,
  context: { readonly key: string; readonly t: Translate },
): PreviewRow {
  const { key, t } = context;
  return {
    kind: 'foe',
    key,
    count: t('combat.import.count', { count: entry.count }),
    name: entry.name,
    custom: entry.custom,
    source: t(entry.custom ? 'combat.import.custom' : 'combat.import.bestiary'),
    hidden: entry.hidden,
    individualInitiative: entry.individualInitiative,
    armorClass: entry.armorClass,
    hitPoints: entry.hitPoints,
    challenge: t('monsters.challenge', { value: challengeRatingText(entry.challengeRating) }),
    attacks: entry.attacks.map(({ name, attack }) => ({
      name,
      bonus: signed(attack.attackBonus),
      reach: attack.reach,
      damage: attack.damage.map((damage) => damageText(damage, t)),
    })),
  };
}

function fileErrorText(error: FileError, t: Translate): string {
  switch (error.kind) {
    case 'json':
      return t('combat.import.errors.json');
    case 'tooManyFoes':
      return t('combat.import.errors.tooManyFoes');
    case 'monsterOrCustom':
      return t('combat.import.errors.monsterOrCustom', { entry: error.entry });
    case 'field':
      return error.path === ''
        ? t('combat.import.errors.shape')
        : t('combat.import.errors.field', { path: error.path });
  }
}
