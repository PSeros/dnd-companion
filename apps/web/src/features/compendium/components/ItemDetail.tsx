import type { ItemView } from '@dnd/application';
import { ArrowLeft, Coins, Gem, Package, Shield, Swords, Weight, type LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Markdown } from '@/components/markdown/Markdown';
import { compendiumHref } from '../compendiumLinks';
import { armorSummary, costText, weaponSummary, weightText } from '../presenters/itemLabels';
import { EditionSwitch } from './EditionSwitch';
import { EntryBadges } from './EntryBadges';
import { itemTypeText } from './itemTypeText';
import { SourceNote } from './SourceNote';

export function ItemDetail({ view }: { readonly view: ItemView }) {
  const t = useTranslations();
  const { entry: item, editions } = view;
  return (
    <article className="space-y-6">
      <Link
        href={`/compendium/items?regeln=${item.edition}` as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('compendium.back')}
      </Link>
      <header>
        <p className="flex items-center gap-2 text-sm text-buff-foreground">
          <Gem aria-hidden className="size-4" />
          {itemTypeText(item, t)}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold sm:text-4xl">{item.name}</h1>
          <EntryBadges edition={item.edition} source={item.source} showEdition={false} />
        </div>
        <div className="mt-3">
          <EditionSwitch
            current={item.edition}
            editions={editions}
            hrefFor={(edition) => compendiumHref({ kind: 'item', slug: item.slug, edition })}
          />
        </div>
      </header>
      <ItemFacts view={view} />
      {item.description !== '' && <Markdown>{item.description}</Markdown>}
      {view.contents.length > 0 && <PackContents view={view} />}
      <SourceNote source={item.source} pack={view.pack} />
    </article>
  );
}

function ItemFacts({ view }: { readonly view: ItemView }) {
  const t = useTranslations();
  const item = view.entry;
  const facts: { icon: LucideIcon; label: string; value: ReactNode }[] = [
    ...(item.cost === null ? [] : [{ icon: Coins, label: t('items.cost'), value: costText(item.cost) }]),
    ...(item.weight === null ? [] : [{ icon: Weight, label: t('items.weight'), value: bundleWeight(view, t) }]),
    ...(item.weapon === null ? [] : [{ icon: Swords, label: t('items.damage'), value: weaponSummary(item.weapon, t) }]),
    ...(item.weapon?.mastery == null ? [] : [{ icon: Swords, label: t('items.mastery'), value: item.weapon.mastery }]),
    ...(item.armor === null
      ? []
      : [{ icon: Shield, label: t('items.armorClass'), value: armorSummary(item.armor, item.bonus, t) }]),
    ...(item.charges === null ? [] : [{ icon: Gem, label: t('items.charges'), value: String(item.charges.maximum) }]),
  ];
  if (facts.length === 0) {
    return null;
  }
  return (
    <dl className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2 sm:p-5">
      {facts.map((fact) => (
        <div key={fact.label} className="flex gap-3">
          <fact.icon aria-hidden className="mt-0.5 size-4 shrink-0 text-buff-foreground" />
          <div>
            <dt className="text-xs tracking-wider text-muted-foreground uppercase">{fact.label}</dt>
            <dd className="mt-0.5 text-heading">{fact.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function bundleWeight(view: ItemView, t: (key: string, values?: Record<string, number>) => string): string {
  const item = view.entry;
  const total = weightText((item.weight ?? 0) * item.bundle);
  return item.bundle === 1 ? total : `${total} (${t('items.bundle', { count: item.bundle })})`;
}

function PackContents({ view }: { readonly view: ItemView }) {
  const t = useTranslations('items');
  return (
    <section className="rounded-xl border border-buff-border bg-secondary/40 p-4 sm:p-5">
      <h2 className="flex items-center gap-2 text-base font-semibold">
        <Package aria-hidden className="size-4 text-buff-foreground" />
        {t('contents')}
      </h2>
      <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        {view.contents.map((content) => (
          <li key={content.slug}>
            <Link
              href={compendiumHref({ kind: 'item', slug: content.slug, edition: view.entry.edition }) as Route}
              className="underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground"
            >
              {content.quantity > 1 ? `${content.quantity}× ` : ''}
              {content.name}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">{t('contentsNote')}</p>
    </section>
  );
}
