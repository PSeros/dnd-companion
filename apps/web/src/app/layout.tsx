import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { SiteHeader } from '@/components/layout/SiteHeader';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('app');
  return { title: { default: t('name'), template: `%s · ${t('name')}` }, description: t('tagline') };
}

export default async function RootLayout({ children }: { readonly children: ReactNode }) {
  const t = await getTranslations('footer');
  return (
    <html lang="de">
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <footer className="border-t text-sm text-muted-foreground">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
              <span>{t('compatible')}</span>
              <Link href="/legal/attribution" className="underline-offset-4 hover:underline">
                {t('attribution')}
              </Link>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
