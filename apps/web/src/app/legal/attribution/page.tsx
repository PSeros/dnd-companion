import { CONTENT_ATTRIBUTIONS } from '@dnd/content';
import { getTranslations } from 'next-intl/server';

export default async function AttributionPage() {
  const t = await getTranslations('attribution');
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">{t('title')}</h1>
      <p className="mt-3 text-muted-foreground">{t('intro')}</p>
      {CONTENT_ATTRIBUTIONS.map((attribution) => (
        <section key={attribution.sourceKey} className="mt-8 rounded-lg border bg-card p-5">
          <h2 className="text-xl font-semibold">{attribution.title}</h2>
          <h3 className="mt-4 text-sm font-medium text-muted-foreground">{t('german')}</h3>
          <p className="mt-1 text-sm">{attribution.noticeDe}</p>
          <h3 className="mt-4 text-sm font-medium text-muted-foreground">{t('english')}</h3>
          <p className="mt-1 text-sm" lang="en">
            {attribution.noticeEn}
          </p>
        </section>
      ))}
    </div>
  );
}
