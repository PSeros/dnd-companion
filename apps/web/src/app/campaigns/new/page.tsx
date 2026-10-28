import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { CreateCampaignForm } from '@/features/campaigns/components/CreateCampaignForm';
import { requireUser } from '@/server/session';

export const metadata: Metadata = { title: 'Neues Abenteuer' };

export default async function NewCampaignPage() {
  await requireUser();
  const t = await getTranslations('campaigns.create');
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
      <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
      <p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
      <div className="mt-8">
        <CreateCampaignForm />
      </div>
    </div>
  );
}
