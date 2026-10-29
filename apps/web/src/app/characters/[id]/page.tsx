import { CharacterNotFoundError } from '@dnd/application';
import { asCharacterId } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cache } from 'react';
import { z } from 'zod';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { CharacterSheet } from '@/features/characters/sheet/CharacterSheet';
import { featureGroupFromParams, sheetTabFromParams } from '@/features/characters/sheet/sheetPresenter';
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
  return (
    <div className="space-y-5">
      <Link
        href="/characters"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('back')}
      </Link>
      <CharacterSheet view={view} tab={sheetTabFromParams(query)} group={featureGroupFromParams(query)} />
    </div>
  );
}
