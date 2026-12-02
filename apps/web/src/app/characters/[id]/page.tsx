import type { CharacterView } from '@dnd/application';
import type { Edition, UserId } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { loadCharacterView } from '@/features/characters/loadCharacterView';
import { CharacterSheet } from '@/features/characters/sheet/CharacterSheet';
import { itemOptionsOf, scrollSpellOptionsOf } from '@/features/characters/inventory/itemOptions';
import {
  companionFromParams,
  featureGroupFromParams,
  inventoryEntryFromParams,
  sheetTabFromParams,
  wildShapeFormFromParams,
} from '@/features/characters/sheet/sheetPresenter';
import { serverContainer } from '@/server/compositionRoot';

type Props = {
  readonly params: Promise<{ id: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await loadCharacterView((await params).id)).character.name };
}

export default async function CharacterPage({ params, searchParams }: Props) {
  const [{ id }, query, t] = await Promise.all([params, searchParams, getTranslations('characters')]);
  const view = await loadCharacterView(id);
  const tab = sheetTabFromParams(query);
  const owner = view.access === 'owner';
  const [inventory, profile, spells, comrades] = await Promise.all([
    tab === 'inventory' ? inventoryInput(view.character, { query, owner }) : null,
    tab === 'profile' && owner ? profileInput(view.character.ownerId, view.character.edition) : null,
    tab === 'spells' && owner ? spellsInput(view.character) : null,
    (tab === 'features' || tab === 'overview') && owner ? comradesOf(view.character) : [],
  ]);
  const back = backLink(view);
  return (
    <div className="space-y-5">
      <Link
        href={back.href as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t(back.label)}
      </Link>
      <CharacterSheet
        view={view}
        tab={tab}
        group={featureGroupFromParams(query)}
        inventory={inventory}
        profile={profile}
        spells={spells}
        comrades={comrades}
        wildShapeForm={wildShapeFormFromParams(query)}
        companion={companionFromParams(query)}
      />
    </div>
  );
}

/** Die Spielleitung kommt von den Helden ihres Abenteuers, der Besitzer aus seiner Charakterliste. */
function backLink(view: CharacterView): { readonly href: string; readonly label: string } {
  return view.access === 'gameMaster' && view.campaign !== null
    ? { href: `/campaigns/${view.campaign.id}/heroes`, label: 'sheet.backToHeroes' }
    : { href: '/characters', label: 'back' };
}

/** Abenteuer derselben Regelversion, in denen der Besitzer mitspielt */
async function profileInput(ownerId: UserId, edition: Edition) {
  const campaigns = await serverContainer().useCases.listMyCampaigns.execute({ actorId: ownerId });
  return {
    campaigns: campaigns
      .filter((campaign) => campaign.edition === edition)
      .map((campaign) => ({ id: campaign.id, name: campaign.name })),
  };
}

/** Die Zauber der Regelversion samt eigenem und geteiltem Homebrew und die möglichen Ziele der Zauber */
async function spellsInput(character: CharacterView['character']) {
  const { id, ownerId, edition } = character;
  const { searchSpells, getComrades } = serverContainer().useCases;
  const [spells, comrades] = await Promise.all([
    searchSpells.execute({ scope: { viewerId: ownerId }, filter: { edition } }),
    getComrades.execute({ actorId: ownerId, characterId: id }),
  ]);
  return {
    comrades,
    options: spells.map(({ id: spellId, name, level, classes, ritual, concentration }) => ({
      id: spellId,
      name,
      level,
      classes,
      ritual,
      concentration,
    })),
  };
}

/** Die anderen Helden des Abenteuers als Ziele für Zauber, Merkmale und Gegenstände */
function comradesOf(character: CharacterView['character']) {
  return serverContainer().useCases.getComrades.execute({ actorId: character.ownerId, characterId: character.id });
}

/**
 * Die Schatzkammer der Regelversion samt Homebrew des Besitzers für den Dialog „Gegenstand hinzufügen“; für den
 * Besitzer dazu die Zauber für Schriftrollen und die Ziele der Eigenschaften
 */
async function inventoryInput(
  character: CharacterView['character'],
  input: { readonly query: SearchParamValues; readonly owner: boolean },
) {
  const { ownerId, edition } = character;
  const { searchItems, searchSpells } = serverContainer().useCases;
  const [items, spells, comrades, t] = await Promise.all([
    searchItems.execute({ filter: { edition }, scope: { viewerId: ownerId } }),
    input.owner ? searchSpells.execute({ scope: { viewerId: ownerId }, filter: { edition } }) : [],
    input.owner ? comradesOf(character) : [],
    getTranslations(),
  ]);
  return {
    selectedId: inventoryEntryFromParams(input.query),
    ...itemOptionsOf(items, t),
    scrollSpells: scrollSpellOptionsOf(spells),
    comrades,
  };
}
