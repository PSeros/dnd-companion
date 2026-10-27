import { BookOpen, NotebookPen, ScrollText, Sparkles, Swords, UserRound, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { currentUser } from '@/server/session';

const FEATURES: readonly { key: string; icon: LucideIcon }[] = [
  { key: 'characters', icon: UserRound },
  { key: 'combat', icon: Swords },
  { key: 'compendium', icon: Sparkles },
  { key: 'wiki', icon: BookOpen },
  { key: 'sessions', icon: ScrollText },
  { key: 'notes', icon: NotebookPen },
];

export default async function HomePage() {
  const [t, user] = await Promise.all([getTranslations(), currentUser()]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('app.name')}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t('app.tagline')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {user === null ? (
            <>
              <Button asChild size="lg">
                <Link href="/register">{t('home.register')}</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/login">{t('home.signIn')}</Link>
              </Button>
            </>
          ) : (
            <Button asChild size="lg">
              <Link href="/campaigns">{t('home.toCampaigns')}</Link>
            </Button>
          )}
        </div>
      </section>
      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ key, icon: Icon }) => (
          <article key={key} className="rounded-lg border bg-card p-5 shadow-sm">
            <Icon aria-hidden className="size-6 text-primary" />
            <h2 className="mt-3 text-lg font-semibold">{t(`home.features.${key}.title`)}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t(`home.features.${key}.description`)}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
