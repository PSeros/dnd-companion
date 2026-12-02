import { Plus } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { newWikiPageHref } from '@/features/wiki/wikiParams';

export default async function WikiPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const [{ campaignId }, t] = await Promise.all([params, getTranslations('wiki')]);
  return (
    <section className="flex flex-col items-start gap-4 rounded-xl border bg-card p-6">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      <p className="text-muted-foreground">{t('selectPage')}</p>
      <Button asChild>
        <Link href={newWikiPageHref(campaignId) as Route}>
          <Plus aria-hidden />
          {t('newPage')}
        </Link>
      </Button>
    </section>
  );
}
