import { gmToChoose } from '@/features/campaigns/gmToChoose';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { NoteBoard } from '@/features/notes/components/NoteBoard';
import { loadNotes } from '@/features/notes/loadNotes';
import { NOTE_QUERY_PARAM } from '@/features/notes/noteParams';
import { loadLinkTargetsIn, loadWikiPages } from '@/features/wiki/loadWiki';
import { requireUser } from '@/server/session';

export default async function NotesPage(props: {
  readonly params: Promise<{ campaignId: string }>;
  readonly searchParams: Promise<Readonly<Record<string, string | string[] | undefined>>>;
}) {
  const [{ campaignId }, searchParams] = await Promise.all([props.params, props.searchParams]);
  const requested = searchParams[NOTE_QUERY_PARAM];
  const initialQuery = typeof requested === 'string' ? requested : '';
  const [notes, pages, campaign, user] = await Promise.all([
    loadNotes(campaignId),
    loadWikiPages(campaignId),
    loadCampaignOverview(campaignId),
    requireUser(),
  ]);
  const targets = await loadLinkTargetsIn(
    campaignId,
    notes.map((note) => note.body),
  );
  return (
    <>
      <LiveTopics interests={['notes', 'wiki']} />
      <NoteBoard
        key={initialQuery}
        initialQuery={initialQuery}
        campaignId={campaignId}
        notes={notes}
        targets={targets}
        pages={pages}
        knownLinks={Object.keys(targets)}
        members={campaign.members
          .filter((member) => member.userId !== user.id)
          .map((member) => ({ userId: member.userId, name: member.displayName ?? '' }))}
        gmUserId={gmToChoose(campaign, user.id)}
        canWriteSecrets={campaign.viewerRole === 'gm'}
      />
    </>
  );
}
