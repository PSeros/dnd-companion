import type { CharacterView, ComradeView } from '@dnd/application';
import { type CharacterBuild, type CharacterFeatureGroup, type Feature, hasMechanics, picksOf } from '@dnd/domain';
import { Calculator } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { pickLabel } from '../choices/choicePresenter';
import { featureSubtitle } from '../../compendium/presenters/featureLabels';
import { AdjustmentsSection } from '../adjustments/AdjustmentsSection';
import { comradeTargets, ownCastTargets } from '../spells/spellsPresenter';
import { FeatureControls } from './FeatureControls';
import { featureControlsOf } from './featureControlsPresenter';
import { featureGroupsOf, featuresInGroup, SHEET_PARAM, SHEET_TABS } from './sheetPresenter';
import { EditableOnly } from './SheetAccess';

/**
 * Die Merkmale aus Klasse, Volk und Hintergrund zum Aufklappen, filterbar nach Herkunft. Was mitrechnet, trägt ein
 * Zeichen; darunter stehen die eigenen Anpassungen für alles, was die App nicht rechnet.
 */
export function FeaturesTab(props: FeatureListProps) {
  const t = useTranslations();
  const { character } = props.view;
  return (
    <div className="space-y-5">
      {props.view.features.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-6 text-muted-foreground">{t('characters.sheet.noFeatures')}</p>
      ) : (
        <FeatureList {...props} />
      )}
      <AdjustmentsSection characterId={character.id} adjustments={character.build.adjustments} />
    </div>
  );
}

interface FeatureListProps {
  readonly view: CharacterView;
  readonly group: CharacterFeatureGroup | null;
  /** Die anderen Helden des Abenteuers als mögliche Ziele; nur für den Besitzer geladen */
  readonly comrades: readonly ComradeView[];
}

function FeatureList(props: FeatureListProps) {
  const t = useTranslations();
  const { view, group } = props;
  const base = `/characters/${view.character.id}?${SHEET_PARAM.tab}=${SHEET_TABS.features}`;
  const features = featuresInGroup(view.features, group);
  const { sheet } = view;
  const targets =
    sheet === null
      ? []
      : [
          ...ownCastTargets(view.character, sheet, t),
          ...props.comrades.flatMap((comrade) => comradeTargets(comrade, t)),
        ];
  return (
    <div className="space-y-4">
      <nav aria-label={t('characters.sheet.featureFilter')} className="flex flex-wrap gap-2">
        {[null, ...featureGroupsOf(view.features)].map((candidate) => (
          <Link
            key={candidate ?? 'all'}
            href={(candidate === null ? base : `${base}&${SHEET_PARAM.group}=${candidate}`) as Route}
            aria-current={candidate === group ? 'page' : undefined}
            scroll={false}
            className={cn(
              'inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm transition-colors',
              candidate === group ? 'border-primary bg-secondary text-secondary-foreground' : 'hover:border-primary/50',
            )}
          >
            {t(`characters.sheet.groups.${candidate ?? 'all'}`)}
          </Link>
        ))}
      </nav>
      <div className="space-y-2.5">
        {features.map(({ feature }, index) => {
          const controls = sheet === null ? null : featureControlsOf(feature, { view, sheet, t });
          return (
            <div key={feature.id} className="rounded-2xl border bg-card">
              <details open={index === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
                  <span>
                    <span className="font-semibold text-heading">{feature.name}</span>{' '}
                    {hasMechanics(feature) && (
                      <Calculator
                        role="img"
                        aria-label={t('characters.sheet.calculated')}
                        className="inline size-3.5 align-[-2px] text-buff-foreground"
                      >
                        <title>{t('characters.sheet.calculated')}</title>
                      </Calculator>
                    )}{' '}
                    <span className="text-xs text-muted-foreground">· {featureSubtitle(feature, t)}</span>
                  </span>
                  {feature.level !== null && (
                    <span className="text-xs whitespace-nowrap text-buff-foreground">
                      {t('abilities.level', { level: feature.level })}
                    </span>
                  )}
                </summary>
                <div className="space-y-2 px-4 pb-4">
                  {feature.choice !== null && (
                    <ChosenLine feature={feature} build={view.character.build} characterId={view.character.id} />
                  )}
                  <Markdown className="prose-sm">{feature.description}</Markdown>
                  <Link
                    href={compendiumHref({ kind: 'feature', slug: feature.slug, edition: feature.edition }) as Route}
                    className="text-sm text-buff-foreground hover:underline"
                  >
                    {t('characters.sheet.openInCompendium')}
                  </Link>
                </div>
              </details>
              {controls !== null && (
                <FeatureControls
                  characterId={view.character.id}
                  featureId={feature.id}
                  featureName={feature.name}
                  controls={controls}
                  targets={targets}
                  concentratingOn={view.character.state.concentratingOn}
                  castingBlocked={view.wildShape?.castingBlocked === true}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Was zu einem Merkmal mit Wahl gewählt ist; fehlt es, führt „Bearbeiten“ hin. */
function ChosenLine(props: {
  readonly feature: Feature;
  readonly build: CharacterBuild;
  readonly characterId: string;
}) {
  const t = useTranslations();
  const picks = picksOf(props.build, props.feature.id);
  const { choice } = props.feature;
  if (picks.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        {t('characters.sheet.notChosen')}{' '}
        <EditableOnly>
          <Link
            href={`/characters/${props.characterId}/edit` as Route}
            className="text-buff-foreground hover:underline"
          >
            {t('characters.sheet.edit')}
          </Link>
        </EditableOnly>
      </p>
    );
  }
  const names = picks.map((pick) => (choice === null ? pick.name : pickLabel(choice.source, pick, t)));
  return (
    <p className="text-sm">
      <span className="text-muted-foreground">{t('characters.sheet.chosen')}: </span>
      <span className="text-buff-foreground">{names.join(', ')}</span>
    </p>
  );
}
