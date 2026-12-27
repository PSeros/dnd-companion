import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Link } from '@/components/link/Link';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import '@fontsource-variable/cinzel';
import '@fontsource-variable/inter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { BattleBar } from '@/features/combat/bar/BattleBar';
import { LiveProvider } from '@/features/combat/live/LiveProvider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { APP_BACKGROUND_COLOR } from '@/lib/appTheme';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('app');
  return {
    title: { default: t('name'), template: `%s · ${t('name')}` },
    description: t('tagline'),
    appleWebApp: { capable: true, title: t('shortName'), statusBarStyle: 'black' },
  };
}

export const viewport: Viewport = { themeColor: APP_BACKGROUND_COLOR };

export default async function RootLayout({ children }: { readonly children: ReactNode }) {
  const t = await getTranslations('footer');
  return (
    <html lang="de" className="dark">
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <TooltipProvider delayDuration={300}>
            <LiveProvider>
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <footer className="border-t text-sm text-muted-foreground">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
                  <span>{t('compatible')}</span>
                  <Link href="/legal/attribution" className="underline-offset-4 hover:text-foreground hover:underline">
                    {t('attribution')}
                  </Link>
                </div>
              </footer>
              <BattleBar />
            </LiveProvider>
          </TooltipProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
