import type { CharacterView } from '@dnd/application';
import type { CharacterFeatureGroup } from '@dnd/domain';
import { Eye } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { InventoryTab, type InventoryTabInput } from '../inventory/InventoryTab';
import { hasSpellsTab, SpellsTab, type SpellsTabInput } from '../spells/SpellsTab';
import { FeaturesTab } from './FeaturesTab';
import { NotesTab } from './NotesTab';
import { OverviewTab } from './OverviewTab';
import { ProfileTab, type ProfileTabInput } from './ProfileTab';
import { SheetAccessProvider } from './SheetAccess';
import { SheetCard } from './SheetCard';
import { SHEET_TABS, type SheetTab } from './sheetPresenter';
import { SheetTabs } from './SheetTabs';

/** Der Bogen: links die Charakterkarte, rechts der gewählte Reiter; die Spielleitung sieht ihn nur lesend. */
export function CharacterSheet(props: {
  readonly view: CharacterView;
  readonly tab: SheetTab;
  readonly group: CharacterFeatureGroup | null;
  /** Nur im Inventar-Reiter geladen: die Schatzkammer der Regelversion für den Dialog „Hinzufügen“ */
  readonly inventory: InventoryTabInput | null;
  /** Nur im Zauber-Reiter des Besitzers geladen: die Zauber der Regelversion für den Dialog „Zauber vorbereiten“ */
  readonly spells: SpellsTabInput | null;
  /** Nur im Profil-Reiter des Besitzers geladen: die Abenteuer, in die der Charakter kann */
  readonly profile: ProfileTabInput | null;
}) {
  const t = useTranslations('characters.sheet');
  const { view } = props;
  const tabs = (Object.keys(SHEET_TABS) as SheetTab[]).filter((key) => key !== 'spells' || hasSpellsTab(view.spells));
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
          <SheetTabs characterId={view.character.id} tabs={tabs} current={tab} />
          {tab === 'overview' && <OverviewTab view={view} />}
          {tab === 'features' && <FeaturesTab view={view} group={props.group} />}
          {tab === 'spells' && <SpellsTab view={view} input={props.spells} />}
          {tab === 'inventory' && props.inventory !== null && <InventoryTab view={view} input={props.inventory} />}
          {tab === 'profile' && <ProfileTab view={view} input={props.profile} />}
          {tab === 'notes' && <NotesTab characterId={view.character.id} notes={view.character.notes} />}
        </section>
      </div>
    </SheetAccessProvider>
  );
}
