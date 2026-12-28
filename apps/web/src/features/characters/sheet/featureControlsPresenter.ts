import type { CharacterView, GrantedSpellView } from '@dnd/application';
import {
  type DerivedSheet,
  type Feature,
  featurePoolId,
  type Spell,
  summonActionOf,
  toggleEffectId,
} from '@dnd/domain';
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
  /** Eigene Anwendungen oder die Klassenressource, aus der es kostet; null: Das Merkmal kostet nichts. */
  readonly uses: PoolModel | null;
}

export interface GrantedSpellModel {
  readonly name: string;
  readonly slug: string | null;
  readonly edition: Feature['edition'];
  /** null: beliebig oft */
  readonly pool: PoolModel | null;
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
  context: { readonly view: CharacterView; readonly sheet: DerivedSheet; readonly t: Translate },
): FeatureActionModel | null {
  const { view, sheet, t } = context;
  const summon = summonActionOf(feature.mechanics);
  const summons = view.featureCreatures.filter(
    ({ id, name }) => summon?.creatures.includes(name) === true || summon?.bound?.includes(id) === true,
  );
  const dialog = castDialogOf({ mechanics: feature.mechanics, duration: '' }, { summons, sheet, t });
  return dialog === null
    ? null
    : {
        dialog,
        uses: poolOf(sheet, feature.mechanics.cost?.pool ?? featurePoolId(feature.id)),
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
  const pool = granted.poolId === null ? null : poolOf(sheet, granted.poolId);
  const { spell } = granted;
  if ((granted.poolId !== null && pool === null) || spell === null) {
    return [];
  }
  return [
    {
      name: granted.name,
      slug: spell.slug,
      edition: spell.edition,
      pool,
      dialog: castDialogOf(spell, { summons: granted.summons, sheet, t }),
      entry: grantedEntry(spell, { pool, t }),
    },
  ];
}

/** Aus dem Vorrat ohne Zauberplatz oder, ohne Vorrat, beliebig oft */
function grantedEntry(
  spell: Spell,
  context: { readonly pool: PoolModel | null; readonly t: Translate },
): CastEntryModel {
  const { pool, t } = context;
  return {
    target: { kind: 'spell', spellId: spell.id },
    name: spell.name,
    level: spell.level,
    concentration: spell.concentration,
    options: [
      {
        poolId: pool?.poolId ?? null,
        label: t(pool === null ? 'characters.features.atWill' : 'characters.features.freeCast'),
        remaining: pool?.remaining ?? null,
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
