import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { GLOBAL_NAVIGATION } from '@/features/navigation/navigation';
import { CommandPalette } from '@/features/search/components/CommandPalette';
import { currentUser, currentUserIsAdmin } from '@/server/session';
import { LogoMark } from './LogoMark';
import { UserMenu } from './UserMenu';

export async function SiteHeader() {
  const [t, user, admin] = await Promise.all([getTranslations(), currentUser(), currentUserIsAdmin()]);
  return (
    <header className="sticky top-0 z-40 border-b bg-header/90 backdrop-blur">
      <div className="mx-auto flex h-15 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-display text-base font-bold tracking-wide text-heading sm:text-lg">
            {t('app.name')}
          </span>
        </Link>
        {user !== null && (
          <nav aria-label={t('nav.main')} className="hidden items-center gap-1 md:flex">
            {GLOBAL_NAVIGATION.filter((item) => item.available).map(({ key, href, icon: Icon }) => (
              <Link
                key={key}
                href={href as Route}
                className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon aria-hidden className="size-4" />
                {t(`nav.${key}`)}
              </Link>
            ))}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-2">
          {user === null ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">{t('nav.signIn')}</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">{t('nav.register')}</Link>
              </Button>
            </>
          ) : (
            <>
              <CommandPalette />
              <UserMenu name={user.name} email={user.email} admin={admin} />
            </>
          )}
        </div>
      </div>
    </header>
  );
}
