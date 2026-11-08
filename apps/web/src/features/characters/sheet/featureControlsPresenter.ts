import type { CharacterView, GrantedSpellView } from '@dnd/application';
import { type DerivedSheet, type Feature, featurePoolId, type Spell, toggleEffectId } from '@dnd/domain';
import { effectText } from '../../items/editor/effectLabels';
import { type CastDialogModel, castDialogOf, type CastEntryModel, type PoolModel } from '../spells/spellsPresenter';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface FeatureToggleModel {
  readonly index: number;
  readonly text: string;
  readonly on: boolean;
}

export interface FeatureActionModel {
  readonly entry: CastEntryModel;
  readonly dialog: CastDialogModel;
  /** null: Das Merkmal kostet nichts. */
  readonly uses: PoolModel | null;
}

export interface GrantedSpellModel {
  readonly name: string;
  readonly slug: string | null;
  readonly edition: Feature['edition'];
  readonly pool: PoolModel;
  readonly entry: CastEntryModel;
  readonly dialog: CastDialogModel | null;
}

/** Was im Reiter Merkmale unter einem Merkmal zu bedienen ist; null bei reinen Tisch-Merkmalen */
export interface FeatureControlsModel {
  readonly toggles: readonly FeatureToggleModel[];
  readonly action: FeatureActionModel | null;
  readonly grantedSpells: readonly GrantedSpellModel[];
  readonly savingThrows: readonly string[];
}

export function featureControlsOf(
  feature: Feature,
  context: { readonly view: CharacterView; readonly sheet: DerivedSheet; readonly t: Translate },
): FeatureControlsModel | null {
  const { mechanics } = feature;
  const { view, sheet, t } = context;
  const controls = {
    toggles: mechanics.toggles.map((toggle, index) => ({
      index,
      text: toggle.changes.map((change) => effectText(change, t)).join(', '),
      on: view.character.state.effects.some(({ id }) => id === toggleEffectId(feature.id, index)),
    })),
    action: actionOf(feature, context),
    grantedSpells: view.grantedSpells
      .filter(({ featureId }) => featureId === feature.id)
      .flatMap((granted) => grantedSpellOf(granted, { feature, sheet, t })),
    savingThrows: mechanics.grants.savingThrows.map((ability) => t(`attributes.${ability}`)),
  };
  const empty =
    controls.toggles.length === 0 &&
    controls.action === null &&
    controls.grantedSpells.length === 0 &&
    controls.savingThrows.length === 0;
  return empty ? null : controls;
}

function actionOf(
  feature: Feature,
  context: { readonly sheet: DerivedSheet; readonly t: Translate },
): FeatureActionModel | null {
  const { sheet, t } = context;
  const dialog = castDialogOf({ mechanics: feature.mechanics, duration: '' }, { summons: [], sheet, t });
  return dialog === null
    ? null
    : {
        dialog,
        uses: poolOf(sheet, featurePoolId(feature.id)),
        entry: {
          target: { kind: 'feature', featureId: feature.id },
          name: feature.name,
          level: 0,
          concentration: false,
          options: [],
          needsOption: false,
        },
      };
}

function grantedSpellOf(
  granted: GrantedSpellView,
  context: { readonly feature: Feature; readonly sheet: DerivedSheet; readonly t: Translate },
): readonly GrantedSpellModel[] {
  const { sheet, t } = context;
  const pool = poolOf(sheet, granted.poolId);
  const { spell } = granted;
  if (pool === null || spell === null) {
    return [];
  }
  return [
    {
      name: granted.name,
      slug: spell.slug,
      edition: spell.edition,
      pool,
      dialog: castDialogOf(spell, { summons: granted.summons, sheet, t }),
      entry: grantedEntry(spell, { poolId: granted.poolId, remaining: pool.remaining, t }),
    },
  ];
}

function grantedEntry(
  spell: Spell,
  context: { readonly poolId: string; readonly remaining: number; readonly t: Translate },
): CastEntryModel {
  return {
    target: { kind: 'spell', spellId: spell.id },
    name: spell.name,
    level: spell.level,
    concentration: spell.concentration,
    options: [
      {
        poolId: context.poolId,
        label: context.t('characters.features.freeCast'),
        remaining: context.remaining,
        slotLevel: null,
      },
    ],
    needsOption: true,
  };
}

function poolOf(sheet: DerivedSheet, poolId: string): PoolModel | null {
  const value = sheet.resources.find(({ pool }) => pool.id === poolId);
  return value === undefined ? null : { poolId, remaining: value.remaining, maximum: value.pool.maximum };
}
