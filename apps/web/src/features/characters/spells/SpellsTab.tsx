import type { CharacterSpellsView, CharacterView, ComradeView } from '@dnd/application';
import { PawPrint } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { EditableOnly } from '../sheet/SheetAccess';
import { type PrepareClass, PrepareSpellsDialog, type SpellOption } from './PrepareSpellsDialog';
import { SpellDetails } from './SpellDetails';
import { SpellList } from './SpellList';
import { SpellsSidebar } from './SpellsSidebar';
import { comradeTargets, ownCastTargets, spellGroups } from './spellsPresenter';

export interface SpellsTabInput {
  /** Alle Zauber der Regelversion, die der Besitzer sehen darf – für den Dialog „Zauber vorbereiten“ */
  readonly options: readonly SpellOption[];
  /** Die anderen Helden des Abenteuers, mit den TP, die der Besitzer sehen darf */
  readonly comrades: readonly ComradeView[];
}

/** Links Zauberwirken, Konzentration, Ressourcen und Ladungen; rechts die Zauber nach Grad zum Aufklappen */
export function SpellsTab(props: { readonly view: CharacterView; readonly input: SpellsTabInput | null }) {
  const t = useTranslations();
  const { view, input } = props;
  const { sheet } = view;
  if (sheet === null) {
    return null;
  }
  const details = Object.fromEntries(
    view.spells.entries.map(({ entry, spell }) => [
      `${entry.className}:${entry.spell.id}`,
      <SpellDetails key={entry.spell.id} spell={spell} />,
    ]),
  );
  return (
    <div className="flex flex-wrap items-start gap-4">
      <aside aria-label={t('characters.spells.sidebar')} className="w-full space-y-3 sm:max-w-xs sm:flex-[1_1_16rem]">
        <SpellsSidebar view={view} sheet={sheet} />
      </aside>
      <div className="min-w-0 flex-[999_1_28rem] space-y-3">
        {view.wildShape?.castingBlocked === true && (
          <p className="flex items-center gap-2 rounded-xl border border-buff-border bg-secondary/40 px-4 py-2.5 text-sm text-secondary-foreground">
            <PawPrint aria-hidden className="size-4 shrink-0" />
            {t('characters.wildShape.castingBlocked')}
          </p>
        )}
        <SpellList
          characterId={view.character.id}
          groups={spellGroups(view.spells, sheet, t)}
          details={details}
          concentratingOn={view.character.state.concentratingOn}
          showClass={view.spells.classes.length > 1}
          castingBlocked={view.wildShape?.castingBlocked === true}
          targets={[
            ...ownCastTargets(view.character, sheet, t),
            ...(input?.comrades ?? []).flatMap((comrade) => comradeTargets(comrade, t)),
          ]}
          actions={
            input !== null && (
              // Lädt das Server-Element noch nach, hält React es im Dev-Modus für einen Listeneintrag ohne Schlüssel.
              <EditableOnly key="prepare-spells">
                <PrepareSpellsDialog
                  characterId={view.character.id}
                  classes={prepareClasses(view.spells)}
                  options={[...input.options, ...missingOptions(view.spells)]}
                />
              </EditableOnly>
            )
          }
        />
      </div>
    </div>
  );
}

function prepareClasses(spells: CharacterSpellsView): PrepareClass[] {
  return spells.classes.map((summary) => ({
    ...summary,
    entries: spells.entries
      .filter(({ entry }) => entry.className === summary.className)
      .map(({ entry, grantedBy }) => ({
        spellId: entry.spell.id,
        level: entry.spell.level,
        alwaysPrepared: entry.alwaysPrepared,
        locked: grantedBy !== null,
      })),
  }));
}

/** Zauber des Charakters, die im Kompendium fehlen (etwa ein entferntes Paket) */
function missingOptions(spells: CharacterSpellsView): SpellOption[] {
  return spells.entries.flatMap(({ entry, spell }) =>
    spell === null
      ? [
          {
            id: entry.spell.id,
            name: entry.spell.name,
            level: entry.spell.level,
            classes: [],
            ritual: false,
            concentration: false,
          },
        ]
      : [],
  );
}

/** Den Reiter gibt es nur für Charaktere, die zaubern oder Zauber haben. */
export function hasSpellsTab(spells: CharacterSpellsView): boolean {
  return spells.classes.length > 0 || spells.entries.length > 0;
}
