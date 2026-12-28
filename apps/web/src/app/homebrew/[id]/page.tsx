import { HomebrewNotFoundError } from '@dnd/application';
import { asHomebrewId, type Edition, homebrewName } from '@dnd/domain';
import { ArrowLeft, ExternalLink, Share2 } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { EditionBadge } from '@/features/campaigns/components/EditionBadge';
import { DeleteHomebrewButton } from '@/features/homebrew/components/DeleteHomebrewButton';
import { HomebrewForm } from '@/features/homebrew/components/HomebrewForm';
import { CreatureEditor } from '@/features/homebrew/creatures/CreatureEditor';
import { updateHomebrewCreatureAction } from '@/features/homebrew/creatures/creatureActions';
import { loadCreatureOptions } from '@/features/homebrew/creatures/loadCreatureOptions';
import { loadMechanicsOptions, loadNameOptions } from '@/features/homebrew/mechanics/loadMechanicsOptions';
import { ShareList } from '@/features/homebrew/components/ShareList';
import { updateHomebrewItemAction } from '@/features/homebrew/actions';
import { type HomebrewListItem, homebrewListItem, shareOptions } from '@/features/homebrew/presenters';
import { ItemEditor } from '@/features/items/editor/ItemEditor';
import { loadItemTemplates } from '@/features/items/loadItemTemplates';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

async function loadOwnEntry(id: string) {
  const user = await requireUser();
  const parsedId = z.uuid().safeParse(id);
  if (!parsedId.success) {
    notFound();
  }
  const { useCases } = serverContainer();
  try {
    const [entry, campaigns] = await Promise.all([
      useCases.getHomebrew.execute({ actorId: user.id, id: asHomebrewId(parsedId.data) }),
      useCases.listMyCampaigns.execute({ actorId: user.id }),
    ]);
    return { entry, campaigns };
  } catch (error) {
    if (error instanceof HomebrewNotFoundError) {
      notFound();
    }
    throw error;
  }
}

export default async function EditHomebrewPage({ params }: { readonly params: Promise<{ id: string }> }) {
  const [{ entry, campaigns }, t] = await Promise.all([loadOwnEntry((await params).id), getTranslations('homebrew')]);
  const item = homebrewListItem(entry, campaigns);
  return (
    <div className="space-y-8">
      <Link
        href="/homebrew"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('back')}
      </Link>
      {entry.content.kind === 'item' ? (
        <>
          <ItemEditor
            eyebrow={`${t('title')} · ${homebrewName(entry)}`}
            initial={entry.content.item}
            edition={entry.edition}
            templates={await loadItemTemplates(entry.edition)}
            options={await loadNameOptions(entry.edition)}
            copies
            cancelHref="/homebrew"
            save={updateHomebrewItemAction.bind(null, entry.id)}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <EntryLinks item={item} edition={entry.edition} />
            <DeleteHomebrewButton entryId={entry.id} />
          </div>
        </>
      ) : entry.content.kind === 'creature' ? (
        <>
          <CreatureEditor
            eyebrow={`${t('title')} · ${homebrewName(entry)}`}
            initial={entry.content.creature}
            edition={entry.edition}
            options={await loadCreatureOptions(entry.edition)}
            save={updateHomebrewCreatureAction.bind(null, entry.id)}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <EntryLinks item={item} edition={entry.edition} />
            <DeleteHomebrewButton entryId={entry.id} />
          </div>
        </>
      ) : (
        <>
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{t(`kinds.${item.kind}`)}</p>
              <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">{homebrewName(entry)}</h1>
              <div className="mt-3">
                <EntryLinks item={item} edition={entry.edition} />
              </div>
            </div>
            <DeleteHomebrewButton entryId={entry.id} />
          </header>
          <HomebrewForm
            target={{ mode: 'edit', id: entry.id, content: entry.content }}
            mechanicsOptions={await loadMechanicsOptions(entry.edition)}
          />
        </>
      )}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <Share2 aria-hidden className="size-5 text-primary" />
          {t('share.title')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('share.hint')}</p>
        <ShareList entryId={entry.id} options={shareOptions(entry, campaigns)} />
      </section>
    </div>
  );
}

async function EntryLinks(props: { readonly item: HomebrewListItem; readonly edition: Edition }) {
  const t = await getTranslations('homebrew');
  return (
    <div className="flex flex-wrap items-center gap-3">
      <EditionBadge edition={props.edition} />
      <Link
        href={props.item.compendiumHref as Route}
        className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
      >
        <ExternalLink aria-hidden className="size-4" />
        {t('viewInCompendium')}
      </Link>
    </div>
  );
}
