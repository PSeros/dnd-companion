import { CharacterNotFoundError } from '@dnd/application';
import { asCharacterId } from '@dnd/domain';
import { ArrowLeft, ScrollText } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cache } from 'react';
import { z } from 'zod';
import { Markdown } from '@/components/markdown/Markdown';
import { Button } from '@/components/ui/button';
import { heroesHref } from '@/features/campaigns/heroes/heroPresenter';
import { characterLine } from '@/features/characters/characterLabels';
import { PortraitImage } from '@/features/characters/components/PortraitImage';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

type Props = { readonly params: Promise<{ campaignId: string; characterId: string }> };

/** Nur Charaktere, die in diesem Abenteuer spielen; alles andere ist eine 404. */
const loadProfile = cache(async (campaignId: string, rawCharacterId: string) => {
  const user = await requireUser();
  const characterId = z.uuid().safeParse(rawCharacterId);
  if (!characterId.success) {
    notFound();
  }
  try {
    const profile = await serverContainer().useCases.getCharacterProfile.execute({
      actorId: user.id,
      characterId: asCharacterId(characterId.data),
    });
    if (profile.campaign?.id !== campaignId) {
      notFound();
    }
    return profile;
  } catch (error) {
    if (error instanceof CharacterNotFoundError) {
      notFound();
    }
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { campaignId, characterId } = await params;
  return { title: (await loadProfile(campaignId, characterId)).summary.name };
}

export default async function HeroProfilePage({ params }: Props) {
  const { campaignId, characterId } = await params;
  const [t, profile] = await Promise.all([getTranslations(), loadProfile(campaignId, characterId)]);
  const { summary } = profile;
  return (
    <div className="space-y-5">
      <Link
        href={heroesHref(campaignId) as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('campaigns.heroes.back')}
      </Link>
      <article aria-labelledby="hero-name" className="flex flex-wrap items-start gap-8">
        <div className="relative aspect-[3/4] w-full max-w-sm shrink-0 overflow-hidden rounded-2xl border border-buff-border bg-gradient-to-br from-secondary to-card">
          <PortraitImage
            character={summary}
            alt={t('characters.sheet.portraitAlt', { name: summary.name })}
            iconClassName="size-32"
          />
        </div>
        <div className="min-w-0 flex-[1_1_22rem] space-y-4">
          <div>
            <h2 id="hero-name" className="font-display text-4xl font-semibold">
              {summary.name}
            </h2>
            <p className="mt-1.5 text-foreground/85">{characterLine(summary)}</p>
            <p className="text-sm text-muted-foreground">
              {t('campaigns.heroes.playedBy', { name: profile.playerName ?? t('campaigns.heroes.unknownPlayer') })}
            </p>
          </div>
          {profile.profile === '' ? (
            <p className="text-muted-foreground">{t('campaigns.heroes.noProfile')}</p>
          ) : (
            <Markdown className="max-w-prose">{profile.profile}</Markdown>
          )}
          {profile.access !== 'fellowPlayer' && (
            <Button asChild variant="outline" className="border-buff-border text-buff-foreground">
              <Link href={`/characters/${summary.id}` as Route}>
                <ScrollText aria-hidden />
                {t('campaigns.heroes.openSheet')}
              </Link>
            </Button>
          )}
        </div>
      </article>
    </div>
  );
}
