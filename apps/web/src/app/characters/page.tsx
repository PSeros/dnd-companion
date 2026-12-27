import { Plus, UserRound } from 'lucide-react';
import type { Metadata } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { CharacterCard } from '@/features/characters/components/CharacterCard';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { loadLiveCursor } from '@/features/combat/live/loadLiveCursor';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

export const metadata: Metadata = { title: 'Meine Charaktere' };

export default async function CharactersPage() {
  const user = await requireUser();
  await loadLiveCursor();
  const [t, characters] = await Promise.all([
    getTranslations('characters'),
    serverContainer().useCases.listMyCharacters.execute({ actorId: user.id }),
  ]);
  return (
    <div>
      <LiveTopics interests={characters.map(({ id }) => `hero:${id}` as const)} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
          <p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
        </div>
        <Button asChild>
          <Link href="/characters/new">
            <Plus aria-hidden />
            {t('new')}
          </Link>
        </Button>
      </div>
      {characters.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-14 text-center">
          <UserRound aria-hidden className="size-10 text-primary" />
          <h2 className="mt-4 text-xl font-semibold">{t('emptyTitle')}</h2>
          <p className="mt-2 max-w-md text-muted-foreground">{t('empty')}</p>
        </div>
      ) : (
        <ul aria-label={t('title')} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {characters.map((character) => (
            <li key={character.id}>
              <CharacterCard character={character} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
