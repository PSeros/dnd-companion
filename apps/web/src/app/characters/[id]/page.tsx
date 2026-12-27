import type { CharacterView } from '@dnd/application';
import type { Edition, UserId } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { loadCharacterView } from '@/features/characters/loadCharacterView';
import { CharacterSheet } from '@/features/characters/sheet/CharacterSheet';
import {
  companionFromParams,
  featureGroupFromParams,
  inventoryEntryFromParams,
  sheetTabFromParams,
  wildShapeFormFromParams,
} from '@/features/characters/sheet/sheetPresenter';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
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
  const profile =
    tab === 'profile' && view.access === 'owner'
      ? await profileInput(view.character.ownerId, view.character.edition)
      : null;
  const back = backLink(view);
  return (
    <div className="space-y-5">
      <LiveTopics interests={[`hero:${view.character.id}`]} />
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
        inventoryEntry={inventoryEntryFromParams(query)}
        profile={profile}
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
