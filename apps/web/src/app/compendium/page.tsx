import { Activity, Compass, Gem, type LucideIcon, PersonStanding, Shield, Skull, Sparkles, Wand } from 'lucide-react';
import type { Metadata, Route } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = { title: 'Kompendium' };

const SECTIONS: readonly { key: string; icon: LucideIcon; href: Route | null }[] = [
  { key: 'spells', icon: Sparkles, href: '/compendium/spells' },
  { key: 'conditions', icon: Activity, href: '/compendium/conditions' },
  { key: 'abilities', icon: Wand, href: '/compendium/abilities' },
  { key: 'classes', icon: Shield, href: '/compendium/classes' },
  { key: 'species', icon: PersonStanding, href: '/compendium/species' },
  { key: 'backgrounds', icon: Compass, href: '/compendium/backgrounds' },
  { key: 'items', icon: Gem, href: '/compendium/items' },
  { key: 'monsters', icon: Skull, href: null },
];

export default async function CompendiumPage() {
  const t = await getTranslations();
  return (
    <div>
      <h1 className="text-3xl font-semibold sm:text-4xl">{t('compendium.title')}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{t('compendium.subtitle')}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SECTIONS.map(({ key, icon: Icon, href }) => {
          const body = (
            <>
              <span className="flex size-11 items-center justify-center rounded-lg border border-buff-border bg-secondary">
                <Icon aria-hidden className="size-5 text-primary" />
              </span>
              <h2 className="mt-4 flex items-center gap-2 text-lg font-semibold">
                {t(`compendium.sections.${key}.title`)}
                {href === null && (
                  <span className="rounded-full border px-1.5 font-sans text-[10px] tracking-wide text-muted-foreground uppercase">
                    {t('nav.soon')}
                  </span>
                )}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{t(`compendium.sections.${key}.description`)}</p>
            </>
          );
          return href === null ? (
            <div key={key} className="rounded-xl border bg-card/50 p-6 opacity-60">
              {body}
            </div>
          ) : (
            <Link
              key={key}
              href={href}
              className="rounded-xl border bg-card p-6 transition-colors hover:border-primary/50"
            >
              {body}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
