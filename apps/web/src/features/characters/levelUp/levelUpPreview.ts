import type { FeatureSummary } from '@dnd/application';
import { ABILITIES, type DerivedSheet, type LevelUpDemands, type SpellcastingClassSummary } from '@dnd/domain';
import { slotRows } from '../sheet/sheetPresenter';
import { signed } from '../wizard/wizardLabels';
import type { LevelUpComparison } from './levelUpComparison';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Ein Wert vor und nach dem Aufstieg; vorher null, wenn es ihn noch nicht gab (neue Klasse, neuer Grad) */
export interface PreviewRow {
  readonly key: string;
  readonly label: string;
  readonly before: string | null;
  readonly after: string;
}

/**
 * Was sich mit der Stufe ändert: Trefferpunkte, Übungsbonus und Trefferwürfel immer, sonst nur, was die Klasse hat
 * oder was sich verschiebt (Attribute, passive Wahrnehmung, Zauberplätze).
 */
export function previewRows(comparison: LevelUpComparison, t: Translate): PreviewRow[] {
  const row = rowsOf(comparison);
  const className = comparison.demands.characterClass.name;
  const casting = (sheet: DerivedSheet) => sheet.spellcasting.find((entry) => entry.className === className);
  return [
    ...row('hitPoints', t('characters.sheet.hitPoints'), (sheet) => String(sheet.hitPoints.maximum)),
    ...row('proficiencyBonus', t('characters.preview.proficiencyBonus'), (sheet) => signed(sheet.proficiencyBonus)),
    ...ABILITIES.flatMap((ability) =>
      changedOnly(row(ability, t(`attributes.${ability}`), (sheet) => String(sheet.abilities[ability].score))),
    ),
    ...row('saveDc', t('characters.levelUp.saveDc'), (sheet) => textOf(casting(sheet)?.saveDc, String)),
    ...row('attack', t('characters.levelUp.spellAttack'), (sheet) => textOf(casting(sheet)?.attackBonus, signed)),
    ...changedOnly(
      row('passivePerception', t('characters.sheet.passivePerception'), (sheet) =>
        String(sheet.skills.perception.passive),
      ),
    ),
    ...spellCountRows(comparison, t),
    ...slotChangeRows(comparison.before?.sheet ?? null, comparison.after.sheet, t),
    ...row('hitDice', t('characters.sheet.hitDiceTotal'), (sheet) =>
      sheet.hitDice.map((pool) => `${pool.total} W${pool.die}`).join(' + '),
    ),
  ];
}

/** Eine Zeile aus demselben Wert vorher und nachher; fehlt er nachher, gibt es keine Zeile. */
function rowsOf(comparison: LevelUpComparison) {
  const before = comparison.before?.sheet ?? null;
  const { sheet: after } = comparison.after;
  return (key: string, label: string, valueOf: (sheet: DerivedSheet) => string | null): PreviewRow[] => {
    const value = valueOf(after);
    return value === null ? [] : [{ key, label, before: before === null ? null : valueOf(before), after: value }];
  };
}

function changedOnly(rows: readonly PreviewRow[]): PreviewRow[] {
  return rows.filter(changed);
}

function textOf(value: number | undefined, format: (value: number) => string): string | null {
  return value === undefined ? null : format(value);
}

/** Zaubertricks und Zauber der aufsteigenden Klasse, soweit sie Höchstzahlen hat */
function spellCountRows(comparison: LevelUpComparison, t: Translate): PreviewRow[] {
  const before = comparison.before?.spellcasting ?? null;
  const after = comparison.after.spellcasting;
  if (after === null || after.mode === null) {
    return [];
  }
  const counts = [
    {
      key: 'cantrips',
      label: t('characters.spells.cantrips'),
      of: (summary: SpellcastingClassSummary) => summary.cantrips.maximum,
    },
    {
      key: 'spells',
      label: t(`characters.levelUp.spellLimit.${after.mode}`),
      of: (summary: SpellcastingClassSummary) => summary.spells.maximum,
    },
  ];
  return counts.flatMap(({ key, label, of }) => {
    const value = of(after);
    if (value === null || value === 0) {
      return [];
    }
    const previous = before === null ? null : of(before);
    return [{ key, label, before: previous === null ? null : String(previous), after: String(value) }];
  });
}

/** Nur Grade, deren Plätze sich ändern */
function slotChangeRows(before: DerivedSheet | null, after: DerivedSheet, t: Translate): PreviewRow[] {
  const earlier = new Map((before === null ? [] : slotRows(before, t)).map((slot) => [slot.id, slot.maximum]));
  return slotRows(after, t).flatMap((slot) => {
    const previous = earlier.get(slot.id) ?? null;
    return previous === slot.maximum
      ? []
      : [
          {
            key: slot.id,
            label: t('characters.levelUp.slots', { grade: slot.label }),
            before: previous === null ? null : String(previous),
            after: String(slot.maximum),
          },
        ];
  });
}

export function changed(row: PreviewRow): boolean {
  return row.before !== row.after;
}

/** Die Klassen- und Unterklassenmerkmale, die genau mit der erreichten Klassenstufe kommen */
export function newFeaturesAt(
  features: readonly FeatureSummary[],
  context: { readonly demands: LevelUpDemands; readonly subclass: string | null },
): FeatureSummary[] {
  const { details, characterClass, classLevel } = context.demands;
  if (details === null) {
    return [];
  }
  const origins = [characterClass.name, ...(context.subclass === null ? [] : [context.subclass])];
  return features.filter(
    (feature) =>
      feature.characterClass === details.key && feature.level === classLevel && origins.includes(feature.origin),
  );
}
