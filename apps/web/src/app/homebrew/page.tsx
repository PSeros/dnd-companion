import type { Metadata } from 'next';
import { Plus } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { HomebrewList } from '@/features/homebrew/components/HomebrewList';
import { homebrewListItem } from '@/features/homebrew/presenters';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

export const metadata: Metadata = { title: 'Homebrew' };

export default async function HomebrewPage() {
  const user = await requireUser();
  const { useCases } = serverContainer();
  const [t, entries, campaigns] = await Promise.all([
    getTranslations('homebrew'),
    useCases.listMyHomebrew.execute({ actorId: user.id }),
    useCases.listMyCampaigns.execute({ actorId: user.id }),
  ]);
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">{t('subtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/homebrew/new?art=spell">
              <Plus aria-hidden />
              {t('newSpell')}
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/homebrew/new?art=feature">
              <Plus aria-hidden />
              {t('newFeature')}
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/homebrew/new?art=item">
              <Plus aria-hidden />
              {t('newItem')}
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/homebrew/new?art=creature">
              <Plus aria-hidden />
              {t('newCreature')}
            </Link>
          </Button>
        </div>
      </div>
      <HomebrewList items={entries.map((entry) => homebrewListItem(entry, campaigns))} />
    </div>
  );
}
