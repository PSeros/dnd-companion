import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const monorepoRoot = fileURLToPath(new URL('../..', import.meta.url));

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: monorepoRoot,
  turbopack: { root: monorepoRoot },
  transpilePackages: ['@dnd/domain', '@dnd/application', '@dnd/content'],
  typedRoutes: true,
  devIndicators: { position: 'bottom-right' },
  // Charakterbilder kommen per Server Action; Fotos vom Handy sind oft größer als das Standardlimit von 1 MB.
  experimental: { serverActions: { bodySizeLimit: '6mb' } },
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
