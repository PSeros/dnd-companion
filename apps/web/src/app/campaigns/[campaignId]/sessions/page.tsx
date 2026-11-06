import type { Route } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { loadPlaySessions } from '@/features/sessions/loadSessions';
import { playSessionHref } from '@/features/sessions/sessionParams';

/** Die neueste Session steht vorn; ohne Sessions bleibt nur der Knopf in der Chronik. */
export default async function SessionsPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, sessions] = await Promise.all([getTranslations('sessions'), loadPlaySessions(campaignId)]);
  const [newest] = sessions;
  if (newest !== undefined) {
    redirect(playSessionHref(campaignId, newest.id) as Route);
  }
  return <p className="rounded-xl border bg-card p-6 text-muted-foreground">{t('empty')}</p>;
}
