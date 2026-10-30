import { CharacterNotFoundError, type CharacterView } from '@dnd/application';
import { asCharacterId, type Edition, type UserId } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Metadata, Route } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cache } from 'react';
import { z } from 'zod';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { CharacterSheet } from '@/features/characters/sheet/CharacterSheet';
import { itemOptionsOf } from '@/features/characters/inventory/itemOptions';
import {
  featureGroupFromParams,
  inventoryEntryFromParams,
  sheetTabFromParams,
} from '@/features/characters/sheet/sheetPresenter';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

type Props = {
  readonly params: Promise<{ id: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

/** Für Seite und Metadaten gemeinsam; fremde oder unbekannte Charaktere ergeben eine 404. */
const loadCharacter = cache(async (id: string) => {
  const user = await requireUser();
  const characterId = z.uuid().safeParse(id);
  if (!characterId.success) {
    notFound();
  }
  try {
    return await serverContainer().useCases.getCharacter.execute({
      actorId: user.id,
      characterId: asCharacterId(characterId.data),
    });
  } catch (error) {
    if (error instanceof CharacterNotFoundError) {
      notFound();
    }
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await loadCharacter((await params).id)).character.name };
}

export default async function CharacterPage({ params, searchParams }: Props) {
  const [{ id }, query, t] = await Promise.all([params, searchParams, getTranslations('characters')]);
  const view = await loadCharacter(id);
  const tab = sheetTabFromParams(query);
  const owner = view.access === 'owner';
  const [inventory, profile, spells] = await Promise.all([
    tab === 'inventory' ? inventoryInput(view.character.edition, query) : null,
    tab === 'profile' && owner ? profileInput(view.character.ownerId, view.character.edition) : null,
    tab === 'spells' && owner ? spellsInput(view.character.ownerId, view.character.edition) : null,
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

/** Die Zauber der Regelversion samt eigenem und geteiltem Homebrew für den Dialog „Zauber vorbereiten“ */
async function spellsInput(ownerId: UserId, edition: Edition) {
  const spells = await serverContainer().useCases.searchSpells.execute({
    scope: { viewerId: ownerId },
    filter: { edition },
  });
  return {
    options: spells.map(({ id, name, level, classes, ritual, concentration }) => ({
      id,
      name,
      level,
      classes,
      ritual,
      concentration,
    })),
  };
}

/** Die Schatzkammer der Regelversion für den Dialog „Gegenstand hinzufügen“ */
async function inventoryInput(edition: Edition, query: SearchParamValues) {
  const [items, t] = await Promise.all([
    serverContainer().useCases.searchItems.execute({ filter: { edition } }),
    getTranslations(),
  ]);
  return { selectedId: inventoryEntryFromParams(query), ...itemOptionsOf(items, t) };
}
