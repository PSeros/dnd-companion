import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { currentUser } from '@/server/session';
import { UserMenu } from './UserMenu';

export async function SiteHeader() {
  const [t, user] = await Promise.all([getTranslations(), currentUser()]);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="font-[family-name:var(--font-display)] text-lg font-semibold">
          {t('app.name')}
        </Link>
        {user !== null && (
          <nav className="text-sm">
            <Link href="/campaigns" className="text-muted-foreground hover:text-foreground">
              {t('nav.campaigns')}
            </Link>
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
            <UserMenu name={user.name} email={user.email} />
          )}
        </div>
      </div>
    </header>
  );
}
