import { type D20Value, type DamageType, type DerivedSheet, SENSES } from '@dnd/domain';
import { speedText } from '../../compendium/presenters/characterOptionLabels';
import { signed } from '../wizard/wizardLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface TraitRow {
  readonly key: 'senses' | 'resistance' | 'immunity' | 'vulnerability';
  readonly label: string;
  readonly value: string;
}

/** Sinne und Verteidigungen für die Karte; was fehlt, bekommt keine Zeile. */
export function traitRows(sheet: DerivedSheet, t: Translate): TraitRow[] {
  const senses = SENSES.flatMap((sense) => {
    const range = sheet.senses[sense];
    return range === undefined ? [] : [`${t(`itemEditor.effects.senses.${sense}`)} ${speedText(range)}`];
  });
  const damage = (types: readonly (DamageType | 'all')[]) =>
    types.map((type) => (type === 'all' ? t('itemEditor.effects.allDamage') : t(`items.damageTypes.${type}`)));
  const { defenses } = sheet;
  const rows: [TraitRow['key'], readonly string[]][] = [
    ['senses', senses],
    ['resistance', damage(defenses.resistance)],
    [
      'immunity',
      [
        ...damage(defenses.immunity),
        ...sheet.conditionImmunities.map((condition) => t(`characters.sheet.conditionNames.${condition}`)),
      ],
    ],
    ['vulnerability', damage(defenses.vulnerability)],
  ];
  return rows.flatMap(([key, values]) =>
    values.length === 0 ? [] : [{ key, label: t(`characters.sheet.traits.${key}`), value: values.join(', ') }],
  );
}

/** „Vorteil gegen Gift“, „+4 zum Aufbrechen von Türen“: was nur gegen etwas gilt und darum nicht in der Zahl steckt */
export function conditionalTexts(value: Pick<D20Value, 'conditional'>, t: Translate): string[] {
  return value.conditional.map((roll) => {
    const against = t(`itemEditor.effects.threats.${roll.against}`);
    return 'mode' in roll
      ? t(`characters.sheet.conditional.${roll.mode}`, { against })
      : t('characters.sheet.conditional.bonus', { bonus: signed(roll.bonus), against });
  });
}

export interface RollHint {
  /** Wofür der Hinweis gilt: „KON“, „Täuschung“ oder, wenn er für alle gilt, die Sammelbezeichnung */
  readonly label: string;
  readonly text: string;
}

/**
 * Gleiche Hinweise mehrerer Würfe stehen zusammen; gilt einer für alle, steht `all` statt der Liste
 * („Rettungswürfe: Vorteil gegen Bezauberung“).
 */
export function rollHints(
  values: readonly { readonly label: string; readonly value: Pick<D20Value, 'conditional' | 'minimumRoll'> }[],
  context: { readonly all: string; readonly t: Translate },
): RollHint[] {
  const { t } = context;
  const byText = new Map<string, string[]>();
  for (const { label, value } of values) {
    const texts = [
      ...conditionalTexts(value, t),
      ...(value.minimumRoll === null ? [] : [t('characters.sheet.minimumRoll', { value: value.minimumRoll })]),
    ];
    for (const text of texts) {
      byText.set(text, [...(byText.get(text) ?? []), label]);
    }
  }
  return [...byText].map(([text, labels]) => ({
    label: labels.length === values.length ? context.all : labels.join(', '),
    text,
  }));
}
