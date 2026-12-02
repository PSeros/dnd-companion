import { BookOpen, NotebookPen, ScrollText, Sparkles, Swords, UserRound, type LucideIcon } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { LogoMark } from '@/components/layout/LogoMark';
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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-24">
      <section className="max-w-4xl">
        <LogoMark className="size-12" />
        <h1 className="mt-6 text-4xl leading-tight font-bold text-balance sm:text-6xl">{t('app.name')}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">{t('app.tagline')}</p>
        <div className="mt-9 flex flex-wrap gap-3">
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
      <section className="mt-16 grid gap-4 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ key, icon: Icon }) => (
          <article key={key} className="rounded-xl border bg-card p-6">
            <span className="flex size-11 items-center justify-center rounded-lg border border-buff-border bg-secondary">
              <Icon aria-hidden className="size-5 text-primary" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">{t(`home.features.${key}.title`)}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{t(`home.features.${key}.description`)}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
