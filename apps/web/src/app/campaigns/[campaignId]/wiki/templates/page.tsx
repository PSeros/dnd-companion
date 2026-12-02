import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { NewTemplateButton } from '@/features/wiki/components/NewTemplateButton';
import { loadWikiTemplates } from '@/features/wiki/loadWiki';
import { wikiTemplateHref } from '@/features/wiki/wikiParams';

export default async function WikiTemplatesPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, templates] = await Promise.all([getTranslations('wiki'), loadWikiTemplates(campaignId)]);
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">{t('templates')}</h1>
        <NewTemplateButton campaignId={campaignId} />
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {templates.map((template) => (
          <li key={template.id}>
            <Link
              href={wikiTemplateHref(campaignId, template.id) as Route}
              className="block rounded-xl border bg-card p-4 hover:border-primary"
            >
              <span className="block font-semibold text-heading">{template.name}</span>
              <span className="block truncate text-sm text-muted-foreground">
                {template.properties.map((property) => property.key).join(', ')}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
