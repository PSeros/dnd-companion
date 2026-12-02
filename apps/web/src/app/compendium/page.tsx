import { Activity, Compass, Gem, type LucideIcon, PersonStanding, Shield, Skull, Sparkles, Wand } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = { title: 'Kompendium' };

const SECTIONS: readonly { key: string; icon: LucideIcon; href: Route }[] = [
  { key: 'spells', icon: Sparkles, href: '/compendium/spells' },
  { key: 'conditions', icon: Activity, href: '/compendium/conditions' },
  { key: 'abilities', icon: Wand, href: '/compendium/abilities' },
  { key: 'classes', icon: Shield, href: '/compendium/classes' },
  { key: 'species', icon: PersonStanding, href: '/compendium/species' },
  { key: 'backgrounds', icon: Compass, href: '/compendium/backgrounds' },
  { key: 'items', icon: Gem, href: '/compendium/items' },
  { key: 'monsters', icon: Skull, href: '/compendium/monsters' },
];

export default async function CompendiumPage() {
  const t = await getTranslations();
  return (
    <div>
      <h1 className="text-3xl font-semibold sm:text-4xl">{t('compendium.title')}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{t('compendium.subtitle')}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SECTIONS.map(({ key, icon: Icon, href }) => (
          <Link
            key={key}
            href={href}
            className="rounded-xl border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <span className="flex size-11 items-center justify-center rounded-lg border border-buff-border bg-secondary">
              <Icon aria-hidden className="size-5 text-primary" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">{t(`compendium.sections.${key}.title`)}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{t(`compendium.sections.${key}.description`)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
