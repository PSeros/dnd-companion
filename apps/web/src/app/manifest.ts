import type { MetadataRoute } from 'next';
import { getTranslations } from 'next-intl/server';
import { APP_BACKGROUND_COLOR } from '@/lib/appTheme';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const t = await getTranslations('app');
  return {
    id: '/',
    name: t('name'),
    short_name: t('shortName'),
    description: t('tagline'),
    lang: 'de',
    start_url: '/campaigns',
    scope: '/',
    display: 'standalone',
    background_color: APP_BACKGROUND_COLOR,
    theme_color: APP_BACKGROUND_COLOR,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
