import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const monorepoRoot = fileURLToPath(new URL('../..', import.meta.url));

const nextConfig: NextConfig = {
  // Für Docker und LXC; Vercel baut sein eigenes Ausgabeformat.
  output: process.env.VERCEL === '1' ? undefined : 'standalone',
  outputFileTracingRoot: monorepoRoot,
  turbopack: { root: monorepoRoot },
  transpilePackages: ['@dnd/domain', '@dnd/application', '@dnd/content'],
  typedRoutes: true,
  devIndicators: { position: 'bottom-right' },
  // Charakterbilder kommen per Server Action und sind oft größer als das Standardlimit von 1 MB. Mehr als 4,5 MB pro
  // Anfrage nimmt Vercel ohnehin nicht an; große Fotos verkleinert schon der Browser.
  experimental: { serverActions: { bodySizeLimit: '4.5mb' } },
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
