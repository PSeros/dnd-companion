import type { CharacterView, ComradeView } from '@dnd/application';
import type { CharacterFeatureGroup } from '@dnd/domain';
import { Eye } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { InventoryTab, type InventoryTabInput } from '../inventory/InventoryTab';
import { hasSpellsTab, SpellsTab, type SpellsTabInput } from '../spells/SpellsTab';
import { FeaturesTab } from './FeaturesTab';
import { NotesTab } from './NotesTab';
import { OverviewTab } from './OverviewTab';
import { ProfileTab, type ProfileTabInput } from './ProfileTab';
import { SettingsTab } from './SettingsTab';
import { SheetAccessProvider } from './SheetAccess';
import { SheetCard } from './SheetCard';
import { SHEET_TABS, type SheetTab } from './sheetPresenter';
import { SheetTabs } from './SheetTabs';
import { WildShapeTab } from '../wildShape/WildShapeTab';
import { CompanionsTab } from '../companions/CompanionsTab';

/** Der Bogen: links die Charakterkarte, rechts der gewählte Reiter; die Spielleitung sieht ihn nur lesend. */
interface CharacterSheetProps {
  readonly view: CharacterView;
  readonly tab: SheetTab;
  readonly group: CharacterFeatureGroup | null;
  /** Nur im Inventar-Reiter geladen: die Schatzkammer der Regelversion für den Dialog „Hinzufügen“ */
  readonly inventory: InventoryTabInput | null;
  /** Nur im Zauber-Reiter des Besitzers geladen: die Zauber der Regelversion für den Dialog „Zauber vorbereiten“ */
  readonly spells: SpellsTabInput | null;
  /** Nur in der Übersicht und im Merkmale-Reiter des Besitzers geladen: mögliche Ziele für Merkmale und Favoriten */
  readonly comrades: readonly ComradeView[];
  /** Nur im Profil-Reiter des Besitzers geladen: die Abenteuer, in die der Charakter kann */
  readonly profile: ProfileTabInput | null;
  /** Die gewählte Gestalt im Reiter Tiergestalt */
  readonly wildShapeForm: string | null;
  /** Der gewählte Gefährte im Reiter Gefährten */
  readonly companion: string | null;
}

export function CharacterSheet(props: CharacterSheetProps) {
  const t = useTranslations('characters.sheet');
  const { view } = props;
  const tabs = (Object.keys(SHEET_TABS) as SheetTab[]).filter((key) => tabAvailable(view, key));
  const tab = tabs.includes(props.tab) ? props.tab : 'overview';
  return (
    <SheetAccessProvider editable={view.access === 'owner'}>
      {view.access === 'gameMaster' && (
        <p className="mb-5 flex items-center gap-2 rounded-xl border border-buff-border bg-secondary/40 px-4 py-2.5 text-sm text-secondary-foreground">
          <Eye aria-hidden className="size-4 shrink-0" />
          {t('readOnly')}
        </p>
      )}
      <div className="flex flex-wrap items-start gap-6">
        <div className="w-full sm:max-w-sm lg:w-[340px] lg:shrink-0">
          <SheetCard view={view} />
        </div>
        <section aria-label={view.character.name} className="min-w-0 flex-[999_1_36rem] space-y-5">
          <SheetTabs
            characterId={view.character.id}
            tabs={tabs}
            current={tab}
            locked={view.wildShape?.castingBlocked === true ? ['spells'] : []}
          />
          <TabContent {...props} tab={tab} />
        </section>
      </div>
    </SheetAccessProvider>
  );
}

function TabContent(props: CharacterSheetProps) {
  const { view } = props;
  switch (props.tab) {
    case 'overview':
      return <OverviewTab view={view} comrades={props.comrades} />;
    case 'features':
      return <FeaturesTab view={view} group={props.group} comrades={props.comrades} />;
    case 'spells':
      return <SpellsTab view={view} input={props.spells} />;
    case 'wildShape':
      return <WildShapeTab view={view} selectedFormId={props.wildShapeForm} />;
    case 'companions':
      return <CompanionsTab view={view} selectedId={props.companion} />;
    case 'inventory':
      return <LoadedInventory view={view} input={props.inventory} />;
    case 'profile':
      return <ProfileTab view={view} input={props.profile} />;
    case 'notes':
      return <NotesTab characterId={view.character.id} notes={view.character.notes} />;
    case 'settings':
      return <SettingsTab view={view} />;
  }
}

function LoadedInventory(props: { readonly view: CharacterView; readonly input: InventoryTabInput | null }) {
  return props.input === null ? null : <InventoryTab view={props.view} input={props.input} />;
}

/** Zauber nur für Zauberwirker, Tiergestalt nur für Druiden ab der Stufe, die sie kennt, Einstellungen nur für den Besitzer */
function tabAvailable(view: CharacterView, tab: SheetTab): boolean {
  switch (tab) {
    case 'spells':
      return hasSpellsTab(view.spells);
    case 'wildShape':
      return view.wildShape !== null;
    case 'settings':
      return view.access === 'owner';
    default:
      return true;
  }
}
