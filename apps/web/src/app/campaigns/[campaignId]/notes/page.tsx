import { gmToChoose } from '@/features/campaigns/gmToChoose';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { NoteBoard } from '@/features/notes/components/NoteBoard';
import { loadNotes } from '@/features/notes/loadNotes';
import { loadLinkTargetsIn, loadWikiPages } from '@/features/wiki/loadWiki';
import { requireUser } from '@/server/session';

export default async function NotesPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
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
    <NoteBoard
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
  );
}
