import { getTranslations } from 'next-intl/server';
import { PlaySessionScreen } from '@/features/sessions/components/PlaySessionScreen';
import { loadPlaySessions } from '@/features/sessions/loadSessions';

/** Die neueste Session steht vorn, ohne Umweg über eine Weiterleitung; ohne Sessions bleibt der Knopf in der Chronik. */
export default async function SessionsPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, sessions] = await Promise.all([getTranslations('sessions'), loadPlaySessions(campaignId)]);
  const [newest] = sessions;
  if (newest !== undefined) {
    return <PlaySessionScreen campaignId={campaignId} sessionId={newest.id} />;
  }
  return <p className="rounded-xl border bg-card p-6 text-muted-foreground">{t('empty')}</p>;
}
