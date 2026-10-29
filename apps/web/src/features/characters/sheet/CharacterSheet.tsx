import type { CharacterView } from '@dnd/application';
import type { CharacterFeatureGroup } from '@dnd/domain';
import { ComingSoonTab } from './ComingSoonTab';
import { FeaturesTab } from './FeaturesTab';
import { NotesTab } from './NotesTab';
import { OverviewTab } from './OverviewTab';
import { SheetCard } from './SheetCard';
import type { SheetTab } from './sheetPresenter';
import { SheetTabs } from './SheetTabs';

/** Der Bogen: links die Charakterkarte, rechts der gewählte Reiter */
export function CharacterSheet(props: {
  readonly view: CharacterView;
  readonly tab: SheetTab;
  readonly group: CharacterFeatureGroup | null;
}) {
  const { view, tab } = props;
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="w-full sm:max-w-sm lg:w-[340px] lg:shrink-0">
        <SheetCard view={view} />
      </div>
      <section aria-label={view.character.name} className="min-w-0 flex-[999_1_36rem] space-y-5">
        <SheetTabs characterId={view.character.id} current={tab} />
        {tab === 'overview' && <OverviewTab view={view} />}
        {tab === 'features' && <FeaturesTab view={view} group={props.group} />}
        {tab === 'spells' && <ComingSoonTab topic="spells" />}
        {tab === 'inventory' && <ComingSoonTab topic="inventory" />}
        {tab === 'notes' && <NotesTab characterId={view.character.id} notes={view.character.notes} />}
      </section>
    </div>
  );
}
